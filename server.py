"""Run the local Planes Overhead site and fetch nearby aircraft from OpenSky."""

from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import math
import os
from pathlib import Path
import re
from threading import Lock
from time import monotonic
from urllib.error import HTTPError, URLError
from urllib.parse import parse_qs, urlencode, urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener


ROOT = Path(__file__).resolve().parent
PUBLIC_FILES = {
    "/": ("index.html", "text/html"),
    "/index.html": ("index.html", "text/html"),
    "/styles.css": ("styles.css", "text/css"),
    "/map-data.js": ("map-data.js", "text/javascript"),
    "/app.js": ("app.js", "text/javascript"),
}
CITY_CENTERS = {
    "boston": (42.3601, -71.0589),
    "new-york": (40.7128, -74.006),
    "chicago": (41.8781, -87.6298),
}
RADIUS_OPTIONS = ("25", "50", "100")
EARTH_RADIUS_KM = 6371.0088
STATES_URL = "https://opensky-network.org/api/states/all"
TOKEN_URL = (
    "https://auth.opensky-network.org/auth/realms/opensky-network"
    "/protocol/openid-connect/token"
)
FEET_PER_METER = 1 / 0.3048


class OpenSkyError(Exception):
    def __init__(self, status, message):
        super().__init__(message)
        self.status = status


class NoRedirects(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        # Send credentials only to the two configured HTTPS endpoints.
        return None


def request_json(url, *, data=None, headers=None):
    request = Request(url, data=data, headers={"Accept": "application/json", **(headers or {})})
    with build_opener(NoRedirects()).open(request, timeout=8) as response:
        return json.load(response)


def finite_number(value):
    return type(value) in (int, float) and math.isfinite(value)


def device_center(query):
    latitude, = query.get("lat", [])
    longitude, = query.get("lon", [])
    lat, lon = float(latitude), float(longitude)
    if not (-90 <= lat <= 90 and -180 <= lon <= 180):
        raise ValueError("Invalid coordinates")
    return lat, lon


def search_boxes(center, radius_km):
    lat, lon = center
    angle = radius_km / EARTH_RADIUS_KM
    latitude_radius = math.degrees(angle)
    south, north = max(-90, lat - latitude_radius), min(90, lat + latitude_radius)
    if south == -90 or north == 90:
        intervals = [(-180, 180)]
    else:
        longitude_radius = math.degrees(math.asin(min(1, math.sin(angle) / math.cos(math.radians(lat)))))
        west, east = lon - longitude_radius, lon + longitude_radius
        if west < -180:
            intervals = [(west + 360, 180), (-180, east)]
        elif east > 180:
            intervals = [(west, 180), (-180, east - 360)]
        else:
            intervals = [(west, east)]

    # Round outward before sending a bounding box to OpenSky.
    return [{
        "lamin": math.floor(south * 100) / 100,
        "lamax": math.ceil(north * 100) / 100,
        "lomin": math.floor(left * 100) / 100,
        "lomax": math.ceil(right * 100) / 100,
    } for left, right in intervals]


def distance_km(center, lat, lon):
    start_lat, start_lon = center
    a = (
        math.sin(math.radians(lat - start_lat) / 2) ** 2
        + math.cos(math.radians(start_lat)) * math.cos(math.radians(lat))
        * math.sin(math.radians(lon - start_lon) / 2) ** 2
    )
    return 2 * EARTH_RADIUS_KM * math.asin(math.sqrt(min(1, a)))


def aircraft_snapshot(payload, bounds, center, radius_km, include_ground=False):
    timestamp = payload.get("time") if isinstance(payload, dict) else None
    if not finite_number(timestamp) or "states" not in payload:
        raise ValueError("Missing OpenSky snapshot fields")
    snapshot_at = datetime.fromtimestamp(timestamp, timezone.utc).isoformat()
    states = payload["states"]
    if states is not None and not isinstance(states, list):
        raise ValueError("Invalid OpenSky state list")

    aircraft = []
    for state in states or []:
        if not isinstance(state, list) or len(state) < 11:
            continue
        icao24, callsign, _, _, _, lon, lat, baro_altitude, on_ground, _, true_track = state[:11]
        vertical_rate = state[11] if len(state) > 11 else None
        if (on_ground and not include_ground) or not (finite_number(lat) and finite_number(lon)):
            continue
        # Extended state vectors identify airport vehicles and obstacles.
        if len(state) > 17 and state[17] in (16, 17, 18, 19, 20):
            continue
        if not (bounds["lamin"] <= lat <= bounds["lamax"] and bounds["lomin"] <= lon <= bounds["lomax"]):
            continue
        if distance_km(center, lat, lon) > radius_km:
            continue
        if not isinstance(icao24, str) or not re.fullmatch(r"[a-fA-F0-9]{6}", icao24):
            continue
        callsign = callsign.strip() if isinstance(callsign, str) else ""
        aircraft.append({
            "id": icao24.lower(),
            "callsign": callsign or icao24.upper(),
            "lat": lat,
            "lon": lon,
            "onGround": bool(on_ground),
            "altitudeFeet": round(baro_altitude * FEET_PER_METER) if finite_number(baro_altitude) else None,
            "verticalRateMps": vertical_rate if finite_number(vertical_rate) else None,
            # Preserve the existing response field for OpenSky's true track.
            "heading": true_track % 360 if finite_number(true_track) else None,
        })
    return {"snapshotAt": snapshot_at, "aircraft": aircraft}


def upstream_error(error, *, token_request=False):
    status = error.code
    retry_after = error.headers.get("X-Rate-Limit-Retry-After-Seconds") or error.headers.get("Retry-After", "")
    error.close()
    if status == 429:
        wait = f" Try again in {retry_after} seconds." if re.fullmatch(r"\d{1,6}", retry_after) else " Try again later."
        return OpenSkyError(429, "OpenSky’s request limit was reached." + wait)
    if status in (401, 403) or (token_request and status == 400):
        return OpenSkyError(502, "OpenSky denied access. Check the server’s OpenSky API client settings.")
    return OpenSkyError(502, f"OpenSky returned HTTP {status}. Try again later.")


class OpenSkyClient:
    def __init__(self, client_id, client_secret):
        self.client_id = client_id
        self.client_secret = client_secret
        self.token = None
        self.token_expires_at = 0
        self.token_lock = Lock()

    def access_token(self, rejected_token=None):
        with self.token_lock:
            if self.token and self.token != rejected_token and monotonic() < self.token_expires_at:
                return self.token
            data = urlencode({
                "grant_type": "client_credentials",
                "client_id": self.client_id,
                "client_secret": self.client_secret,
            }).encode("utf-8")
            try:
                result = request_json(TOKEN_URL, data=data)
            except HTTPError as error:
                raise upstream_error(error, token_request=True) from None
            token = result.get("access_token") if isinstance(result, dict) else None
            if not isinstance(token, str) or not token:
                raise OpenSkyError(502, "OpenSky did not return an access token.")
            lifetime = result.get("expires_in", 1800)
            self.token = token
            self.token_expires_at = monotonic() + max(0, lifetime - 30 if finite_number(lifetime) else 0)
            return token

    def fetch_states(self, bounds, token, include_ground):
        headers = {"Cache-Control": "no-cache"}
        if token:
            headers["Authorization"] = f"Bearer {token}"
        params = {**bounds, "extended": 1} if include_ground else bounds
        return request_json(f"{STATES_URL}?{urlencode(params)}", headers=headers)

    def snapshot(self, city, center, radius_km, include_ground=False):
        if bool(self.client_id) != bool(self.client_secret):
            raise OpenSkyError(503, "Set both OpenSky API client variables on the server, or leave both unset.")
        token = self.access_token() if self.client_id else None
        snapshots = []
        try:
            for bounds in search_boxes(center, radius_km):
                try:
                    payload = self.fetch_states(bounds, token, include_ground)
                except HTTPError as error:
                    if error.code != 401 or not token:
                        raise
                    error.close()
                    token = self.access_token(rejected_token=token)
                    payload = self.fetch_states(bounds, token, include_ground)
                snapshots.append(aircraft_snapshot(payload, bounds, center, radius_km, include_ground))
        except HTTPError as error:
            raise upstream_error(error) from None
        aircraft = {plane["id"]: plane for snapshot in snapshots for plane in snapshot["aircraft"]}
        return {
            "source": "OpenSky Network",
            "city": city,
            "radiusKm": radius_km,
            "includeGround": include_ground,
            "snapshotAt": min(snapshot["snapshotAt"] for snapshot in snapshots),
            "aircraft": sorted(aircraft.values(), key=lambda plane: (plane["callsign"], plane["id"])),
        }


class Handler(BaseHTTPRequestHandler):
    def log_request(self, code="-", size="-"):
        url = urlsplit(self.path)
        if url.path == "/api/aircraft" and parse_qs(url.query).get("city") == ["device"]:
            self.log_message('"%s /api/aircraft?city=device %s" %s %s', self.command, self.request_version, str(code), str(size))
        else:
            super().log_request(code, size)

    def send_content(self, status, content_type, data):
        self.send_response(status)
        self.send_header("Content-Type", f"{content_type}; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(data)

    def send_json(self, status, payload):
        self.send_content(status, "application/json", json.dumps(payload).encode("utf-8"))

    def serve_page(self, path):
        filename, content_type = PUBLIC_FILES[path]
        self.send_content(200, content_type, (ROOT / filename).read_bytes())

    def do_HEAD(self):
        path = urlsplit(self.path).path
        if path in PUBLIC_FILES:
            self.serve_page(path)
        else:
            self.send_error(404)

    def do_GET(self):
        url = urlsplit(self.path)
        if url.path in PUBLIC_FILES:
            self.serve_page(url.path)
        elif url.path == "/api/aircraft":
            if self.headers.get("Sec-Fetch-Site") == "cross-site":
                self.send_json(403, {"error": "Open the local Planes Overhead page to refresh."})
                return
            query = parse_qs(url.query, keep_blank_values=True)
            cities = query.get("city", ["new-york"])
            if len(cities) != 1 or (cities[0] != "device" and cities[0] not in CITY_CENTERS):
                self.send_json(400, {"error": "Choose a city or use your location."})
                return
            radii = query.get("radiusKm", ["25"])
            if len(radii) != 1 or radii[0] not in RADIUS_OPTIONS:
                self.send_json(400, {"error": "Choose a radius of 25, 50, or 100 km."})
                return
            ground = query.get("includeGround", ["0"])
            if ground not in (["0"], ["1"]):
                self.send_json(400, {"error": "includeGround must be 0 or 1."})
                return
            city = cities[0]
            try:
                center = device_center(query) if city == "device" else CITY_CENTERS[city]
            except ValueError:
                self.send_json(400, {"error": "The location coordinates were invalid. Try locating again or pick a city."})
                return
            try:
                snapshot = self.server.opensky.snapshot(city, center, int(radii[0]), include_ground=ground == ["1"])
            except OpenSkyError as error:
                self.send_json(error.status, {"error": str(error)})
            except (TimeoutError, URLError):
                self.send_json(502, {"error": "Couldn’t reach OpenSky. Check your internet connection and try again."})
            except (ValueError, OverflowError, OSError):
                self.send_json(502, {"error": "OpenSky returned an unreadable response. Try again later."})
            else:
                self.send_json(200, snapshot)
        else:
            self.send_error(404)


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 8000), Handler) as server:
        server.opensky = OpenSkyClient(os.getenv("OPENSKY_CLIENT_ID", ""), os.getenv("OPENSKY_CLIENT_SECRET", ""))
        print("Planes Overhead is running at http://127.0.0.1:8000/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
