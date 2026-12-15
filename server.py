"""Serve Planes Overhead and fetch aircraft from the configured live feed."""

from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import math
import os
from pathlib import Path
import re
from threading import Lock
from time import monotonic, time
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
ADSB_LOL_URL = "https://api.adsb.lol/v2"
ADSB_LOL_CACHE_SECONDS = 12
LIVE_AIRCRAFT_ENABLED = os.getenv("PLANES_OVERHEAD_LIVE_AIRCRAFT", "1") == "1"
METAR_URL = "https://aviationweather.gov/api/site/metar"
METAR_MAX_AGE_HOURS = 2
TOKEN_URL = (
    "https://auth.opensky-network.org/auth/realms/opensky-network"
    "/protocol/openid-connect/token"
)
FEET_PER_METER = 1 / 0.3048


class AircraftFeedError(Exception):
    def __init__(self, status, message, retry_after=None):
        super().__init__(message)
        self.status = status
        self.retry_after = retry_after


class NoRedirects(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        # Send credentials only to the two configured HTTPS endpoints.
        return None


def request_json(url, *, data=None, headers=None):
    request = Request(url, data=data, headers={"Accept": "application/json", **(headers or {})})
    with build_opener(NoRedirects()).open(request, timeout=8) as response:
        return None if response.status == 204 else json.load(response)


def finite_number(value):
    return type(value) in (int, float) and math.isfinite(value)


def metar_visibility(raw_report):
    # Read the prevailing visibility group before remarks or runway reports.
    if not isinstance(raw_report, str):
        return None
    wind = re.search(
        r"(?:^|\s)(?:\d{3}|VRB|///)(?:\d{2,3}|//)(?:G(?:\d{2,3}|//))?(?:KT|MPS|KMH)\b",
        raw_report.partition(" RMK ")[0],
    )
    if not wind:
        return None
    groups = raw_report[wind.end():].lstrip()
    groups = re.sub(r"^\d{3}V\d{3}\s+", "", groups, count=1)
    miles = re.match(r"([MP]?)(\d+\s+\d+/\d+|\d+/\d+|\d+(?:\.\d+)?)SM(?=\s|=|$)", groups)
    if miles:
        qualifier = {"M": "<", "P": ">", "": ""}[miles[1]]
        return f"{qualifier}{miles[2]} sm"
    metric = re.match(r"(\d{4})(?:NDV)?(?=\s|=|$)", groups)
    if re.match(r"CAVOK(?=\s|=|$)", groups) or (metric and metric[1] == "9999"):
        return "10 km or more"
    if metric:
        meters = int(metric[1])
        return f"{meters:,} m" if meters else "<50 m"
    return None


def airport_weather(station):
    query = urlencode({"ids": station, "format": "json", "hours": METAR_MAX_AGE_HOURS})
    reports = request_json(f"{METAR_URL}?{query}", headers={"User-Agent": "Planes Overhead (local airport weather)"})
    if reports is None:
        return None
    if not isinstance(reports, list):
        raise ValueError("Invalid METAR response")
    now = time()
    recent = (report for report in reports if isinstance(report, dict) and report.get("icaoId") == station
              and finite_number(report.get("obsTime")) and now - METAR_MAX_AGE_HOURS * 3600 <= report["obsTime"] <= now + 60)
    report = max(recent, key=lambda item: item["obsTime"], default=None)
    if report is None:
        return None
    direction = report.get("wdir")
    speed = report.get("wspd")
    gust = report.get("wgst")
    return {
        "observedAt": datetime.fromtimestamp(report["obsTime"], timezone.utc).isoformat(),
        "windDirection": direction if direction == "VRB" or (finite_number(direction) and 0 <= direction <= 360) else None,
        "windSpeedKt": speed if finite_number(speed) and speed >= 0 else None,
        "windGustKt": gust if finite_number(gust) and gust > 0 else None,
        "visibility": metar_visibility(report.get("rawOb")),
    }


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


def state_payload(payload):
    timestamp = payload.get("time") if isinstance(payload, dict) else None
    if not finite_number(timestamp) or "states" not in payload:
        raise ValueError("Missing OpenSky snapshot fields")
    snapshot_at = datetime.fromtimestamp(timestamp, timezone.utc).isoformat()
    states = payload["states"]
    if states is not None and not isinstance(states, list):
        raise ValueError("Invalid OpenSky state list")

    return snapshot_at, states or []


def aircraft_state(state, include_ground):
    if not isinstance(state, list) or len(state) < 11:
        return None
    icao24, callsign, _, position_time, _, lon, lat, baro_altitude, on_ground, ground_speed, true_track = state[:11]
    if (on_ground and not include_ground) or not (finite_number(lat) and finite_number(lon)):
        return None
    if not (-90 <= lat <= 90 and -180 <= lon <= 180):
        return None
    # Extended state vectors identify airport vehicles and obstacles.
    if len(state) > 17 and state[17] in (16, 17, 18, 19, 20):
        return None
    if not isinstance(icao24, str) or not re.fullmatch(r"[a-fA-F0-9]{6}", icao24):
        return None
    callsign = callsign.strip() if isinstance(callsign, str) else ""
    vertical_rate = state[11] if len(state) > 11 else None
    return {
        "id": icao24.lower(),
        "callsign": callsign or icao24.upper(),
        "lat": lat,
        "lon": lon,
        "positionTime": position_time if type(position_time) is int and position_time > 0 else None,
        "onGround": bool(on_ground),
        "altitudeFeet": round(baro_altitude * FEET_PER_METER) if finite_number(baro_altitude) else None,
        "groundSpeedMps": ground_speed if finite_number(ground_speed) and ground_speed >= 0 else None,
        "verticalRateMps": vertical_rate if finite_number(vertical_rate) else None,
        "heading": true_track % 360 if finite_number(true_track) else None,
    }


def aircraft_snapshot(payload, bounds, center, radius_km, include_ground=False):
    snapshot_at, states = state_payload(payload)
    aircraft = []
    for state in states:
        plane = aircraft_state(state, include_ground)
        if plane is None:
            continue
        lat, lon = plane["lat"], plane["lon"]
        if not (bounds["lamin"] <= lat <= bounds["lamax"] and bounds["lomin"] <= lon <= bounds["lomax"]):
            continue
        if distance_km(center, lat, lon) > radius_km:
            continue
        aircraft.append(plane)
    return {"snapshotAt": snapshot_at, "aircraft": aircraft}


def upstream_error(error, *, source="OpenSky", token_request=False):
    status = error.code
    retry_after = error.headers.get("X-Rate-Limit-Retry-After-Seconds") or error.headers.get("Retry-After", "")
    error.close()
    if status == 429:
        delay = max(1, int(retry_after)) if re.fullmatch(r"\d{1,8}", retry_after) else 60
        return AircraftFeedError(429, f"{source}’s request limit was reached. Try again in {delay} seconds.", delay)
    if source == "OpenSky" and (status in (401, 403) or (token_request and status == 400)):
        return AircraftFeedError(502, "OpenSky denied access. Check the server’s OpenSky API client settings.")
    return AircraftFeedError(502, f"{source} returned HTTP {status}. Try again later.")


class OpenSkyClient:
    source = "OpenSky Network"

    def __init__(self, client_id, client_secret):
        self.client_id = client_id
        self.client_secret = client_secret
        self.token = None
        self.token_expires_at = 0
        self.token_lock = Lock()
        self.states_lock = Lock()
        self.states_resume_at = 0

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
                raise AircraftFeedError(502, "OpenSky did not return an access token.")
            lifetime = result.get("expires_in", 1800)
            self.token = token
            self.token_expires_at = monotonic() + max(0, lifetime - 30 if finite_number(lifetime) else 0)
            return token

    def fetch_states(self, params, token):
        headers = {"Cache-Control": "no-cache"}
        if token:
            headers["Authorization"] = f"Bearer {token}"
        return request_json(f"{STATES_URL}?{urlencode(params)}", headers=headers)

    def current_states(self, params):
        if bool(self.client_id) != bool(self.client_secret):
            raise AircraftFeedError(503, "Set both OpenSky API client variables on the server, or leave both unset.")
        with self.states_lock:
            delay = math.ceil(self.states_resume_at - monotonic())
            if delay > 0:
                raise AircraftFeedError(429, f"OpenSky’s request limit was reached. Try again in {delay} seconds.", delay)
            try:
                return self.request_states(params)
            except AircraftFeedError as error:
                if error.status == 429:
                    self.states_resume_at = monotonic() + error.retry_after
                raise

    def request_states(self, params):
        token = self.access_token() if self.client_id else None
        try:
            try:
                return self.fetch_states(params, token)
            except HTTPError as error:
                if error.code != 401 or not token:
                    raise
                error.close()
                return self.fetch_states(params, self.access_token(rejected_token=token))
        except HTTPError as error:
            raise upstream_error(error) from None

    def observation(self, icao24):
        snapshot_at, states = state_payload(self.current_states({"icao24": icao24, "extended": 1}))
        observation = next((plane for state in states if (plane := aircraft_state(state, True))
                            and plane["id"] == icao24 and plane["positionTime"] is not None), None)
        return {"source": self.source, "snapshotAt": snapshot_at, "observation": observation}

    def snapshot(self, city, center, radius_km, include_ground=False):
        snapshots = []
        for bounds in search_boxes(center, radius_km):
            params = {**bounds, "extended": 1} if include_ground else bounds
            payload = self.current_states(params)
            snapshots.append(aircraft_snapshot(payload, bounds, center, radius_km, include_ground))
        aircraft = {plane["id"]: plane for snapshot in snapshots for plane in snapshot["aircraft"]}
        return {
            "source": self.source,
            "city": city,
            "radiusKm": radius_km,
            "includeGround": include_ground,
            "snapshotAt": min(snapshot["snapshotAt"] for snapshot in snapshots),
            "aircraft": sorted(aircraft.values(), key=lambda plane: (plane["callsign"], plane["id"])),
        }


def adsb_aircraft(state, snapshot_seconds):
    if not isinstance(state, dict) or state.get("category") in ("C1", "C2", "C3", "C4", "C5"):
        return None
    icao24 = state.get("hex")
    lat, lon = state.get("lat"), state.get("lon")
    if not isinstance(icao24, str) or not re.fullmatch(r"[a-fA-F0-9]{6}", icao24):
        return None
    if not (finite_number(lat) and finite_number(lon) and -90 <= lat <= 90 and -180 <= lon <= 180):
        return None
    callsign = state.get("flight")
    altitude = state.get("alt_baro")
    speed = state.get("gs")
    track = state.get("track")
    vertical_rate = state.get("baro_rate")
    if not finite_number(vertical_rate):
        vertical_rate = state.get("geom_rate")
    age = state.get("seen_pos")
    return {
        "id": icao24.lower(),
        "callsign": (callsign.strip() if isinstance(callsign, str) else "") or icao24.upper(),
        "lat": lat,
        "lon": lon,
        "positionTime": int(snapshot_seconds - age) if finite_number(age) and 0 <= age < snapshot_seconds else None,
        "onGround": altitude == "ground" or state.get("ground") is True,
        "altitudeFeet": round(altitude) if finite_number(altitude) else None,
        "groundSpeedMps": speed * 1852 / 3600 if finite_number(speed) and speed >= 0 else None,
        "verticalRateMps": vertical_rate / (60 * FEET_PER_METER) if finite_number(vertical_rate) else None,
        "heading": track % 360 if finite_number(track) else None,
    }


class AdsbLolClient:
    source = "adsb.lol"

    def __init__(self, api_key):
        self.headers = {"User-Agent": "Planes Overhead classroom preview"}
        if api_key:
            self.headers["x-api-key"] = api_key
        self.cache = {}
        self.request_lock = Lock()
        self.resume_at = 0

    def current_aircraft(self, path):
        with self.request_lock:
            now = monotonic()
            saved = self.cache.get(path)
            if saved and now - saved[0] < ADSB_LOL_CACHE_SECONDS:
                return saved[1]
            delay = math.ceil(self.resume_at - now)
            if delay > 0:
                raise AircraftFeedError(429, f"adsb.lol’s request limit was reached. Try again in {delay} seconds.", delay)
            try:
                payload = request_json(f"{ADSB_LOL_URL}/{path}", headers=self.headers)
            except HTTPError as error:
                failure = upstream_error(error, source=self.source)
                if failure.status == 429:
                    self.resume_at = monotonic() + failure.retry_after
                raise failure from None
            timestamp = payload.get("now") if isinstance(payload, dict) else None
            if not finite_number(timestamp) or not isinstance(payload.get("ac"), list):
                raise ValueError("Missing adsb.lol snapshot fields")
            snapshot_seconds = timestamp / 1000
            snapshot_at = datetime.fromtimestamp(snapshot_seconds, timezone.utc).isoformat()
            aircraft = [plane for state in payload["ac"] if (plane := adsb_aircraft(state, snapshot_seconds))]
            result = snapshot_at, aircraft
            if path not in self.cache and len(self.cache) >= 128:
                del self.cache[next(iter(self.cache))]
            self.cache[path] = monotonic(), result
            return result

    def observation(self, icao24):
        snapshot_at, aircraft = self.current_aircraft(f"hex/{icao24}")
        observation = next((plane for plane in aircraft if plane["id"] == icao24 and plane["positionTime"] is not None), None)
        return {"source": self.source, "snapshotAt": snapshot_at, "observation": observation}

    def snapshot(self, city, center, radius_km, include_ground=False):
        # Round the center sent upstream and expand the query to cover the original circle.
        rounded = tuple(round(coordinate, 2) for coordinate in center)
        offset_km = distance_km(center, *rounded)
        radius_nm = math.ceil((radius_km + offset_km) / 1.852)
        lat, lon = rounded
        snapshot_at, aircraft = self.current_aircraft(f"point/{lat:.2f}/{lon:.2f}/{radius_nm}")
        nearby = [plane for plane in aircraft if (include_ground or not plane["onGround"])
                  and distance_km(center, plane["lat"], plane["lon"]) <= radius_km]
        return {
            "source": self.source, "city": city, "radiusKm": radius_km, "includeGround": include_ground,
            "snapshotAt": snapshot_at, "aircraft": sorted(nearby, key=lambda plane: (plane["callsign"], plane["id"])),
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

    def send_aircraft(self, fetch, *args):
        source = self.server.aircraft_feed.source
        try:
            result = fetch(*args)
        except AircraftFeedError as error:
            self.send_json(error.status, {"error": str(error), "retryAfterSeconds": error.retry_after})
        except (TimeoutError, URLError):
            self.send_json(502, {"error": f"Couldn’t reach {source}. Try again later."})
        except (ValueError, OverflowError, OSError):
            self.send_json(502, {"error": f"{source} returned an unreadable response. Try again later."})
        else:
            self.send_json(200, result)

    def serve_page(self, path):
        filename, content_type = PUBLIC_FILES[path]
        data = (ROOT / filename).read_bytes()
        if filename == "index.html" and not LIVE_AIRCRAFT_ENABLED:
            data = data.replace(
                b'name="planes-overhead-live" content="enabled"',
                b'name="planes-overhead-live" content="disabled"',
            )
        self.send_content(200, content_type, data)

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
        elif url.path == "/api/airport-weather":
            if self.headers.get("Sec-Fetch-Site") == "cross-site":
                self.send_json(403, {"error": "Open the local Planes Overhead page to view airport weather."})
                return
            station = parse_qs(url.query, keep_blank_values=True).get("station", [])
            if len(station) != 1 or not re.fullmatch(r"[A-Z]{4}", station[0]):
                self.send_json(400, {"error": "Choose a valid airport weather station."})
                return
            try:
                weather = airport_weather(station[0])
            except (TimeoutError, URLError, ValueError, OverflowError, OSError):
                self.send_json(502, {"error": "Couldn’t load a report from the Aviation Weather Center."})
            else:
                self.send_json(200, {"report": weather})
        elif url.path in ("/api/aircraft", "/api/aircraft/observation"):
            if not LIVE_AIRCRAFT_ENABLED:
                self.send_json(403, {"error": "Live aircraft are disabled on this deployment."})
                return
            if self.headers.get("Sec-Fetch-Site") == "cross-site":
                self.send_json(403, {"error": "Open the local Planes Overhead page to refresh."})
                return
            query = parse_qs(url.query, keep_blank_values=True)
            if url.path == "/api/aircraft/observation":
                aircraft = query.get("icao24", [])
                if len(aircraft) != 1 or not re.fullmatch(r"[a-f0-9]{6}", aircraft[0]):
                    self.send_json(400, {"error": "Select a valid live aircraft to record."})
                    return
                self.send_aircraft(self.server.aircraft_feed.observation, aircraft[0])
                return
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
            self.send_aircraft(self.server.aircraft_feed.snapshot, city, center, int(radii[0]), ground == ["1"])
        else:
            self.send_error(404)


if __name__ == "__main__":
    provider = os.getenv("PLANES_OVERHEAD_AIRCRAFT_FEED", "opensky")
    if provider == "opensky":
        feed = OpenSkyClient(os.getenv("OPENSKY_CLIENT_ID", ""), os.getenv("OPENSKY_CLIENT_SECRET", ""))
    elif provider == "adsb.lol":
        feed = AdsbLolClient(os.getenv("ADSB_LOL_API_KEY", ""))
    else:
        raise SystemExit("PLANES_OVERHEAD_AIRCRAFT_FEED must be opensky or adsb.lol.")
    host = os.getenv("PLANES_OVERHEAD_HOST", "127.0.0.1")
    port = int(os.getenv("PORT", "8000"))
    with ThreadingHTTPServer((host, port), Handler) as server:
        server.aircraft_feed = feed
        print(f"Planes Overhead is listening on {host}:{server.server_port}", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
