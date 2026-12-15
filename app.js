const demoAircraft = [
  { id: 'demo-1', callsign: 'NOVA241', latOffset: 0.1002, lonOffset: -0.151, altitudeFeet: 12400, heading: 65, verticalRateMps: 7.6 },
  { id: 'demo-2', callsign: 'KITE508', latOffset: 0.0562, lonOffset: 0.159, altitudeFeet: 6800, heading: 140, verticalRateMps: -4.5 },
  { id: 'demo-3', callsign: 'WAVE316', latOffset: -0.1118, lonOffset: -0.169, altitudeFeet: 21500, heading: 308, verticalRateMps: 0.2 },
  { id: 'demo-4', callsign: 'LUMA082', latOffset: -0.1018, lonOffset: 0.166, altitudeFeet: 3250, heading: 225 },
  { id: 'demo-5', callsign: 'ORBT620', latOffset: 0.1602, lonOffset: 0.053, altitudeFeet: 17400, heading: 12 },
  { id: 'demo-6', callsign: 'AERO305', latOffset: 0.31, lonOffset: -0.25, altitudeFeet: 28500, heading: 185 },
  { id: 'demo-7', callsign: 'SKYL716', latOffset: -0.59, lonOffset: 0.38, altitudeFeet: 32000, heading: 335 },
  { id: 'demo-8', callsign: 'RAMP218', latOffset: -0.07, lonOffset: -0.12, altitudeFeet: null, heading: 115, onGround: true },
];

const replayMotion = {
  'demo-1': { speedKmh: 240, turnDegrees: 180, altitudeChangeFeet: 5400 },
  'demo-2': { speedKmh: 230, turnDegrees: 190, altitudeChangeFeet: -3600 },
  'demo-3': { speedKmh: 270, turnDegrees: 170, altitudeChangeFeet: 0 },
  'demo-4': { speedKmh: 185, turnDegrees: 175, altitudeChangeFeet: 2700 },
  'demo-5': { speedKmh: 280, turnDegrees: -190, altitudeChangeFeet: -4300 },
  'demo-6': { speedKmh: 310, turnDegrees: 65, altitudeChangeFeet: 6400 },
  'demo-7': { speedKmh: 335, turnDegrees: 110, altitudeChangeFeet: -7200 },
};

const newYorkPlaces = [
  { name: 'Manhattan', lat: 40.765, lon: -73.984, kind: 'city' },
  { name: 'Brooklyn', lat: 40.650, lon: -73.958, kind: 'city' },
  { name: 'Queens', lat: 40.713, lon: -73.826, kind: 'city' },
  { name: 'The Bronx', lat: 40.849, lon: -73.879, kind: 'city' },
  { name: 'Staten Island', lat: 40.572, lon: -74.146, kind: 'city' },
  { name: 'Jersey City', lat: 40.733, lon: -74.080, kind: 'place' },
  { name: 'Newark', lat: 40.730, lon: -74.190, kind: 'place' },
  { name: 'Yonkers', lat: 40.947, lon: -73.877, kind: 'place' },
  { name: 'Hackensack', lat: 40.893, lon: -74.060, kind: 'place' },
  { name: 'Union', lat: 40.691, lon: -74.292, kind: 'place' },
  { name: 'Elizabeth', lat: 40.669, lon: -74.210, kind: 'place' },
  { name: 'Valley Stream', lat: 40.671, lon: -73.694, kind: 'place' },
  { name: 'Long Island', lat: 40.872, lon: -73.698, kind: 'region' },
  { name: 'New Jersey', lat: 40.805, lon: -74.320, kind: 'region' },
  { name: 'Lower New York Bay', lat: 40.535, lon: -73.981, kind: 'water' },
  { name: 'Upper Bay', lat: 40.656, lon: -74.051, kind: 'water' },
];

const cities = {
  boston: {
    name: 'Boston', state: 'MA', lat: 42.3601, lon: -71.0589, timeZone: 'America/New_York',
    places: [
      { name: 'Boston', lat: 42.341, lon: -71.075, kind: 'city' },
      { name: 'Cambridge', lat: 42.376, lon: -71.128, kind: 'city' },
      { name: 'Somerville', lat: 42.397, lon: -71.102, kind: 'place' },
      { name: 'Revere', lat: 42.423, lon: -71.002, kind: 'place' },
      { name: 'Brookline', lat: 42.324, lon: -71.137, kind: 'place' },
      { name: 'Newton', lat: 42.334, lon: -71.209, kind: 'place' },
      { name: 'Quincy', lat: 42.252, lon: -71.002, kind: 'place' },
      { name: 'Lynn', lat: 42.474, lon: -70.955, kind: 'place' },
      { name: 'Medford', lat: 42.418, lon: -71.106, kind: 'place' },
      { name: 'Boston Harbor', lat: 42.329, lon: -70.970, kind: 'water' },
      { name: 'Massachusetts Bay', lat: 42.379, lon: -70.764, kind: 'water' },
    ],
  },
  'new-york': {
    name: 'New York', mapName: 'New York City', state: 'NY', lat: 40.7128, lon: -74.006,
    timeZone: 'America/New_York', places: newYorkPlaces,
  },
  chicago: {
    name: 'Chicago', state: 'IL', lat: 41.8781, lon: -87.6298, timeZone: 'America/Chicago',
    places: [
      { name: 'Chicago', lat: 41.859, lon: -87.635, kind: 'city' },
      { name: 'Oak Park', lat: 41.888, lon: -87.793, kind: 'place' },
      { name: 'Cicero', lat: 41.845, lon: -87.755, kind: 'place' },
      { name: 'Evanston', lat: 42.046, lon: -87.687, kind: 'place' },
      { name: 'Skokie', lat: 42.033, lon: -87.753, kind: 'place' },
      { name: 'Des Plaines', lat: 42.032, lon: -87.898, kind: 'place' },
      { name: 'Hyde Park', lat: 41.795, lon: -87.597, kind: 'place' },
      { name: 'Oak Lawn', lat: 41.718, lon: -87.744, kind: 'place' },
      { name: 'Hammond', lat: 41.613, lon: -87.497, kind: 'place' },
      { name: 'Lake Michigan', lat: 41.937, lon: -87.455, kind: 'water' },
    ],
  },
};

const map = document.querySelector('#map');
const canvas = document.querySelector('#basemap');
const ctx = canvas.getContext('2d');
const clusterLayer = document.querySelector('#aircraft-clusters');
const markerLayer = document.querySelector('#aircraft-markers');
const markerDetails = document.querySelector('#marker-details');
const aircraftList = document.querySelector('#aircraft-list');
const aircraftTableScroll = document.querySelector('#aircraft-table-scroll');
const aircraftSortButtons = aircraftTableScroll.querySelectorAll('[data-sort]');
const aircraftRows = new Map();
const aircraftSearch = document.querySelector('#aircraft-search');
const callsignSearch = document.querySelector('#callsign-search');
const callsignStatus = document.querySelector('#callsign-status');
const altitudeChart = document.querySelector('#altitude-chart');
const altitudeBands = altitudeChart.querySelectorAll('[data-altitude-band]');
const flightDetails = document.querySelector('.flight-details');
const flightDetailsTitle = document.querySelector('#details-title');
const aircraftDetails = document.querySelector('#aircraft-details');
const selectedPositionAge = document.querySelector('#selected-position-age');
const positionAgeKey = document.querySelector('#position-age-key');
const speedOverlay = document.querySelector('#speed-overlay');
const speedLegend = document.querySelector('#speed-legend');
const airportOverlay = document.querySelector('#airport-overlay');
const airportSource = document.querySelector('#airport-source');
const airportSummary = document.querySelector('#map-airports');
const airportMarkerLayer = document.querySelector('#airport-markers');
const airportDetails = document.querySelector('#airport-details');
const airportName = document.querySelector('#airport-name');
const airportCode = document.querySelector('#airport-code');
const airportLocation = document.querySelector('#airport-location');
const airportTraffic = document.querySelector('#airport-traffic');
const closeAirportButton = document.querySelector('#close-airport-details');
const airportWeatherCard = document.querySelector('#airport-weather');
const weatherAirport = document.querySelector('#weather-airport');
const airportWeatherStatus = document.querySelector('#airport-weather-status');
const airportWeatherReport = document.querySelector('#airport-weather-report');
const airportWind = document.querySelector('#airport-wind');
const airportVisibility = document.querySelector('#airport-visibility');
const airportObserved = document.querySelector('#airport-observed');
const coordinates = document.querySelector('#map-coordinates');
const scaleBar = document.querySelector('#scale');
const scaleLabel = document.querySelector('#scale-label');
const zoomIn = document.querySelector('#zoom-in');
const zoomOut = document.querySelector('#zoom-out');
const recenter = document.querySelector('#recenter');
const panMap = document.querySelector('#pan-map');
const mobileMapTip = document.querySelector('#mobile-map-tip');
const refreshButton = document.querySelector('#refresh');
const copyMapViewButton = document.querySelector('#copy-map-view');
const mapShareStatus = document.querySelector('#map-share-status');
const mapShareFallback = document.querySelector('#map-share-fallback');
const mapShareUrl = document.querySelector('#map-share-url');
const searchAreaButton = document.querySelector('#search-area');
const mapPickButton = document.querySelector('#pick-map-spot');
const mapPickInstructions = document.querySelector('#map-pick-instructions');
const mapPickTarget = document.querySelector('#map-pick-target');
const demoButton = document.querySelector('#use-demo');
const replayModeButton = document.querySelector('#replay-mode');
const importDemoReplayButton = document.querySelector('#import-demo-replay');
const demoReplayFileInput = document.querySelector('#demo-replay-file');
const demoReplayFileStatus = document.querySelector('#demo-replay-file-status');
const demoReplayActions = document.querySelector('#demo-replay-actions');
const saveDemoReplayButton = document.querySelector('#save-demo-replay');
const replayControls = document.querySelector('#replay-controls');
const replayPlayback = document.querySelector('#replay-playback');
const replaySlider = document.querySelector('#replay-time');
const replayElapsed = document.querySelector('#replay-elapsed');
const replayDurationLabel = document.querySelector('#replay-duration');
const replayCoverage = document.querySelector('#replay-coverage');
const replayRange = document.querySelector('#replay-range');
const replayGaps = document.querySelector('#replay-gaps');
const replayAltitudeChart = document.querySelector('#replay-altitude-chart');
const replayAltitudeGraph = document.querySelector('#replay-altitude-graph');
const replayAltitudeCanvas = document.querySelector('#replay-altitude-canvas');
const replayAltitudeContext = replayAltitudeCanvas.getContext('2d');
const replayAltitudeTime = document.querySelector('#replay-altitude-time');
const replayAltitudeReading = document.querySelector('#replay-altitude-reading');
const replayAltitudeHigh = document.querySelector('#replay-altitude-high');
const replayAltitudeLow = document.querySelector('#replay-altitude-low');
const replayAltitudeMid = document.querySelector('#replay-altitude-mid');
const replayAltitudeEnd = document.querySelector('#replay-altitude-end');
const replayAltitudeMissing = document.querySelector('#replay-altitude-missing');
const recordingControls = document.querySelector('#recording-controls');
const startRecordingButton = document.querySelector('#start-recording');
const stopRecordingButton = document.querySelector('#stop-recording');
const replayRecordingButton = document.querySelector('#replay-recording');
const recordingStatus = document.querySelector('#recording-status');
const locationButton = document.querySelector('#use-location');
const modeBadge = document.querySelector('#mode-badge');
const modeLabel = document.querySelector('#mode-label');
const liveUpdate = document.querySelector('#live-update');
const snapshotSource = document.querySelector('#snapshot-source');
const adsbCredit = document.querySelector('#adsb-credit');
const lastUpdateTime = document.querySelector('#last-update-time');
const snapshotTime = document.querySelector('#snapshot-time');
const refreshStatus = document.querySelector('#refresh-status');
const locationStatus = document.querySelector('#location-status');
const citySelect = document.querySelector('#location-select');
const customCenter = document.querySelector('#custom-center');
const customCenterForm = document.querySelector('#custom-center-form');
const coordinateFields = [
  { input: document.querySelector('#custom-latitude'), error: document.querySelector('#latitude-error'), limit: 90 },
  { input: document.querySelector('#custom-longitude'), error: document.querySelector('#longitude-error'), limit: 180 },
];
const radiusSelect = document.querySelector('#radius-select');
const hideGround = document.querySelector('#hide-ground');
const altitudeUnits = document.querySelector('#altitude-units');
const altitudeFeetOption = document.querySelector('#altitude-feet');
const altitudeMeters = document.querySelector('#altitude-meters');
const mapRadius = document.querySelector('#map-radius');
const coordinateOption = new Option('', 'coordinates');
coordinateOption.disabled = true;
const coordinateLocations = {
  device: { name: 'My location', areaLabel: 'your location', pageTitle: 'Airspace near you', recenterName: 'my location' },
  custom: { name: 'Custom center', areaLabel: 'the custom center', pageTitle: 'Custom airspace' },
  map: { name: 'Map area', areaLabel: 'the searched area', pageTitle: 'Airspace in this area' },
};
const mapSource = document.querySelector('#map-source');
const number = new Intl.NumberFormat('en-US');
const callsignOrder = new Intl.Collator('en-US', { numeric: true, sensitivity: 'base' });
const distanceNumber = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const cardinalDirections = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
const metersPerFoot = 0.3048;
const levelRateMps = 100 * metersPerFoot / 60;
const earthRadiusKm = 6371.0088;
const radians = Math.PI / 180;
const kmPerLatitudeDegree = earthRadiusKm * radians;
const knotsPerMeterPerSecond = 3600 / 1852;
const arrowPixelsPerKnot = 0.18;
const olderPositionSeconds = 30;
const minZoom = 0.75;
const maxZoom = 4;
const clusterZoomLimit = 2.2;
const clusterDistance = 56;
const airportTrafficRadiusKm = 10;
const narrowLayout = window.matchMedia('(max-width: 49rem)');
const demoReplayDuration = Number(replaySlider.max);
const demoReplayFileFormat = 'planes-overhead-demo-replay';
const demoReplayFileLimit = 2 * 1024 * 1024;
const replaySpeed = 10;
const replayPlotInset = 8;
const recordingDuration = 600_000;
const recordingInterval = 30_000;
const liveAircraftSources = ['OpenSky Network', 'adsb.lol'];
const gapThreshold = recordingInterval / 1000 + 15;

const sharedView = new URLSearchParams(location.search);
const sharedCity = sharedView.get('city');
const sharedRadius = sharedView.get('radiusKm');
if (Object.hasOwn(cities, sharedCity)) citySelect.value = sharedCity;
if (!Object.hasOwn(cities, citySelect.value)) citySelect.value = 'new-york';
if (Array.from(radiusSelect.options).some(({ value }) => value === sharedRadius)) radiusSelect.value = sharedRadius;
let lastNamedCity = citySelect.value;
let activeLocation = cities[citySelect.value];
let activeMapKey;
let radiusKm = Number(radiusSelect.value);
let radiusOutline;
let radiusExtent;
let longitudeFactor;
let landPaths;
let roadPath;
const view = { lat: activeLocation.lat, lon: activeLocation.lon, zoom: 1, width: 0, height: 0 };
const offline = location.protocol === 'file:';
const liveAircraftEnabled = !offline && document.querySelector('meta[name="planes-overhead-live"]').content === 'enabled';
let aircraftInView = [];
let aircraftSortKey = 'distanceKm';
let aircraftSortDirection = 'ascending';
let observationClock;
let lastSnapshot = null;
let refreshFailure = '';
let currentRequest = null;
let locationRequest = null;
let replayTracks = null;
let replayDuration = demoReplayDuration;
let recording = null;
let replayRecording = null;
let replayPreviousView;
let replaySecond = 0;
let replaySelectedId;
let replayFrame = null;
let replayStartedAt;
let selectedAircraft;
let flightDetailsDismissed = false;
let flightDetailsOpener;
let showMarkerDetails = false;
let drag;
let selectedAirport = '';
let airportRadiusOutline;
let airportDetailsOpener;
let airportOptionsKey;
let airportWeatherRequest;
let pickingSpot = false;
let pickPress;
let nextFrame = null;

function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="#${name}-icon"/></svg>`;
}

function travelDirection(track) {
  return cardinalDirections[Math.round(track / 45) % cardinalDirections.length];
}

function pixelsPerDegree() {
  const fitWidth = view.width / (radiusExtent.lon * longitudeFactor);
  const fitHeight = view.height / radiusExtent.lat;
  return 0.43 * Math.min(fitWidth, fitHeight) * view.zoom;
}

function wrapLongitude(lon) {
  return (lon % 360 + 540) % 360 - 180;
}

function distanceFromLocation({ lat, lon }, center = activeLocation) {
  const dLat = (lat - center.lat) * radians;
  const dLon = wrapLongitude(lon - center.lon) * radians;
  const a = Math.sin(dLat / 2) ** 2
    + Math.cos(center.lat * radians) * Math.cos(lat * radians) * Math.sin(dLon / 2) ** 2;
  return 2 * earthRadiusKm * Math.asin(Math.sqrt(Math.min(1, a)));
}

function destination({ lat, lon }, bearing, arc) {
  const startLat = lat * radians;
  const latitude = Math.sin(startLat) * Math.cos(arc) + Math.cos(startLat) * Math.sin(arc) * Math.cos(bearing);
  const endLat = Math.asin(Math.max(-1, Math.min(1, latitude)));
  const dLon = Math.atan2(
    Math.sin(bearing) * Math.sin(arc) * Math.cos(startLat),
    Math.cos(arc) - Math.sin(startLat) * Math.sin(endLat),
  );
  return { lat: endLat / radians, lon: wrapLongitude(lon + dLon / radians) };
}

function circleOutline(center, radius) {
  const arc = radius / earthRadiusKm;
  return Array.from({ length: 128 }, (_, index) => destination(center, 2 * Math.PI * index / 128, arc));
}

function updateRadiusOutline() {
  radiusOutline = circleOutline(activeLocation, radiusKm);
  radiusExtent = {
    lat: Math.max(...radiusOutline.map(({ lat }) => Math.abs(lat - activeLocation.lat))),
    lon: Math.max(...radiusOutline.map(({ lon }) => Math.abs(wrapLongitude(lon - activeLocation.lon)))),
  };
  mapRadius.textContent = `${radiusKm} km radius`;
}

function project(lat, lon, scale = pixelsPerDegree()) {
  return {
    x: view.width / 2 + wrapLongitude(lon - view.lon) * scale * longitudeFactor,
    y: view.height / 2 - (lat - view.lat) * scale,
  };
}

function coordinatesAtPoint(x, y, scale = pixelsPerDegree()) {
  return {
    lat: Math.max(-90, Math.min(90, view.lat - (y - view.height / 2) / scale)),
    lon: wrapLongitude(view.lon + (x - view.width / 2) / (scale * longitudeFactor)),
  };
}

function mapPath(lines, closed, lonShift = 0) {
  const path = new Path2D();
  for (const [[firstLon, firstLat], ...points] of lines) {
    path.moveTo((firstLon + lonShift - activeLocation.lon) * longitudeFactor, activeLocation.lat - firstLat);
    for (const [lon, lat] of points) {
      path.lineTo((lon + lonShift - activeLocation.lon) * longitudeFactor, activeLocation.lat - lat);
    }
    if (closed) path.closePath();
  }
  return path;
}

function worldLandPaths() {
  const { lat, lon } = activeLocation;
  const width = 3 / longitudeFactor;
  const paths = [];
  for (const [[west, south, east, north], rings] of worldMap.land) {
    if (south > lat + 2.5 || north < lat - 2.5) continue;
    for (const shift of [-360, 0, 360]) {
      if (west + shift <= lon + width && east + shift >= lon - width) {
        paths.push(mapPath(rings, true, shift));
      }
    }
  }
  return paths;
}

function drawGeography(scale, center) {
  ctx.save();
  ctx.translate(center.x, center.y);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#263e46';
  ctx.strokeStyle = '#3a545a';
  ctx.lineWidth = 1 / scale;
  for (const land of landPaths) {
    ctx.fill(land, 'evenodd');
    ctx.stroke(land);
  }
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#21333d';
  ctx.lineWidth = 2.6 / scale;
  ctx.stroke(roadPath);
  ctx.strokeStyle = '#455c5d';
  ctx.lineWidth = 1.1 / scale;
  ctx.stroke(roadPath);
  ctx.restore();
}

function traceRadius(outline, scale) {
  const points = outline.map(({ lat, lon }) => project(lat, lon, scale));
  const maxJump = 180 * scale * longitudeFactor;
  let crossesEdge = false;
  let previous = points[0];
  ctx.beginPath();
  ctx.moveTo(previous.x, previous.y);
  for (const point of [...points.slice(1), points[0]]) {
    if (Math.abs(point.x - previous.x) > maxJump) {
      ctx.moveTo(point.x, point.y);
      crossesEdge = true;
    } else {
      ctx.lineTo(point.x, point.y);
    }
    previous = point;
  }
  if (!crossesEdge) ctx.closePath();
  return !crossesEdge;
}

function drawRadius(scale) {
  if (traceRadius(radiusOutline, scale)) {
    ctx.fillStyle = '#65f0cb0c';
    ctx.fill();
  }
  ctx.setLineDash([6, 5]);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#83e7cbbb';
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawAirportRadius(scale) {
  if (!airportRadiusOutline) return;
  if (traceRadius(airportRadiusOutline, scale)) {
    ctx.fillStyle = '#ffd18a13';
    ctx.fill();
  }
  ctx.lineWidth = 1.25;
  ctx.strokeStyle = '#ffd18a99';
  ctx.stroke();
}

function drawRadar(center, scale) {
  const step = scale * 0.055 * radiusKm / 25;
  ctx.beginPath();
  for (let x = center.x % step; x < view.width; x += step) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, view.height);
  }
  for (let y = center.y % step; y < view.height; y += step) {
    ctx.moveTo(0, y);
    ctx.lineTo(view.width, y);
  }
  ctx.lineWidth = 1;
  ctx.strokeStyle = '#94d0d01b';
  ctx.stroke();

  drawRadius(scale);

  ctx.beginPath();
  ctx.moveTo(center.x - 5, center.y);
  ctx.lineTo(center.x + 5, center.y);
  ctx.moveTo(center.x, center.y - 5);
  ctx.lineTo(center.x, center.y + 5);
  ctx.lineWidth = 1;
  ctx.strokeStyle = '#9be7d191';
  ctx.stroke();

  if (activeLocation.areaLabel) {
    ctx.beginPath();
    ctx.arc(center.x, center.y, 5, 0, 2 * Math.PI);
    ctx.fillStyle = '#83abff';
    ctx.strokeStyle = '#e3edff';
    ctx.fill();
    ctx.stroke();
  }
}

function drawReplayTrail(scale) {
  const track = replayTracks?.get(replayRecording ? replaySelectedId : selectedAircraft?.id);
  if (!track || replaySecond === 0) return;

  const maxJump = 180 * scale * longitudeFactor;
  let previous;
  ctx.save();
  ctx.beginPath();
  for (let second = 0; second <= replaySecond; second += 1) {
    const sample = track[second];
    if (!sample) continue;
    const { lat, lon } = sample;
    const point = project(lat, lon, scale);
    if (!previous || sample.gapBefore || Math.abs(point.x - previous.x) > maxJump) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
    previous = point;
  }
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#10212d';
  ctx.stroke();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#65f0cb';
  ctx.stroke();
  ctx.restore();
}

function drawSpeedArrows(points) {
  if (!speedOverlay.checked) return;

  ctx.save();
  ctx.beginPath();
  points.forEach(({ x, y }, index) => {
    const { heading, groundSpeedMps } = aircraftInView[index];
    const marker = markerLayer.children[index];
    const moving = Number.isFinite(heading) && Number.isFinite(groundSpeedMps) && groundSpeedMps > 0;
    const bearing = heading * radians;
    const dx = Math.sin(bearing);
    const dy = -Math.cos(bearing);
    marker.classList.toggle('is-vector-south', moving && dy > 0.45);
    if (marker.hidden || !moving) return;

    const length = groundSpeedMps * (knotsPerMeterPerSecond * arrowPixelsPerKnot);
    const startX = x + dx * 22;
    const startY = y + dy * 22;
    const endX = startX + dx * length;
    const endY = startY + dy * length;
    const head = Math.min(7, length * 0.6);
    const wing = head * 0.6;
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.moveTo(endX - dx * head - dy * wing, endY - dy * head + dx * wing);
    ctx.lineTo(endX, endY);
    ctx.lineTo(endX - dx * head + dy * wing, endY - dy * head - dx * wing);
  });
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#10212d';
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#9bc5ff';
  ctx.stroke();
  ctx.restore();
}

function reserveMapLabel(occupied, x, y, halfWidth) {
  const left = x - halfWidth;
  const right = x + halfWidth;
  const top = y - 9;
  const bottom = y + 9;
  if (left < 5 || right > view.width - 5 || top < 5 || bottom > view.height - 5) return false;
  if (occupied.some(([l, t, r, b]) => left < r && right > l && top < b && bottom > t)) return false;
  occupied.push([left, top, right, bottom]);
  return true;
}

function drawAirports(occupied, scale) {
  const markers = [];
  const latitudeSpan = view.height / (2 * scale);
  for (const [index, [code, name, lat, lon]] of mapAirports.entries()) {
    if (Math.abs(lat - view.lat) > latitudeSpan) continue;
    const { x, y } = project(lat, lon, scale);
    if (x < 8 || x > view.width - 8 || y < 8 || y > view.height - 8) continue;
    const key = String(index);
    const edge = key === selectedAirport ? 16 : 13;
    markers.push({ key, x, y, code, label: `${code} · ${name}`, edge });
    occupied.push([x - edge, y - edge, x + edge, y + edge]);
  }

  ctx.save();
  ctx.font = '700 11px system-ui';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#18222b';
  const selected = markers.find((marker) => marker.key === selectedAirport);
  const labelOrder = selected ? [selected, ...markers.filter((marker) => marker !== selected)] : markers;
  for (const marker of labelOrder) {
    const { x, y, code, edge } = marker;
    const halfWidth = ctx.measureText(code).width / 2 + 4;
    const offset = edge + halfWidth + 3;
    const candidates = [[x + offset, y], [x - offset, y]];
    if (marker === selected || view.zoom >= 1) candidates.push([x, y + edge + 12], [x, y - edge - 12]);
    const position = candidates.find(([labelX, labelY]) => reserveMapLabel(occupied, labelX, labelY, halfWidth));
    if (!position) continue;
    ctx.fillStyle = marker === selected ? '#fff0d2' : '#f6d394';
    ctx.strokeText(code, ...position);
    ctx.fillText(code, ...position);
  }
  ctx.restore();
  const summary = markers.length ? `Airports in view. ${markers.map(({ label }) => label).join('. ')}.` : 'No airports in this view.';
  if (airportSummary.textContent !== summary) airportSummary.textContent = summary;
  renderAirportControls(markers);
}

function renderAirportControls(markers) {
  const previous = new Map(Array.from(airportMarkerLayer.children, (marker) => [marker.dataset.airport, marker]));
  for (const { key, x, y, label } of markers) {
    let marker = previous.get(key);
    if (!marker) {
      marker = document.createElement('button');
      marker.type = 'button';
      marker.className = 'airport-marker';
      marker.dataset.airport = key;
      marker.setAttribute('aria-label', label);
      marker.setAttribute('aria-controls', 'airport-details airport-weather');
      marker.title = label;
      marker.innerHTML = '<span class="airport-symbol" aria-hidden="true"></span>';
      marker.addEventListener('click', (event) => {
        selectAirport(key, marker);
        if (event.detail === 0) airportName.focus({ preventScroll: true });
        airportDetails.scrollIntoView({ block: 'nearest' });
      });
      airportMarkerLayer.append(marker);
    }
    marker.style.left = `${x}px`;
    marker.style.top = `${y}px`;
    marker.setAttribute('aria-pressed', String(key === selectedAirport));
    previous.delete(key);
  }
  for (const marker of previous.values()) marker.remove();

  const options = [...markers];
  if (selectedAirport && !options.some(({ key }) => key === selectedAirport)) {
    const [code, name] = mapAirports[Number(selectedAirport)];
    options.unshift({ key: selectedAirport, label: `${code} · ${name}` });
  }
  const key = options.map((airport) => airport.key).join(',');
  if (airportOptionsKey !== key) {
    airportOptionsKey = key;
    const prompt = options.length ? 'Choose an airport' : 'No airports in this view';
    weatherAirport.replaceChildren(new Option(prompt, ''), ...options.map((airport) => new Option(airport.label, airport.key)));
    weatherAirport.value = selectedAirport;
  }
}

function drawPlaces(markerPoints, scale) {
  const occupied = markerPoints.map(({ x, y }) => [x - 25, y - 22, x + 25, y + 43]);
  if (airportOverlay.checked) drawAirports(occupied, scale);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const place of activeLocation.places) {
    const { x, y } = project(place.lat, place.lon);
    const { kind } = place;
    ctx.font = {
      city: '600 13px system-ui', place: '12px system-ui',
      region: '600 12px system-ui', water: 'italic 12px system-ui',
    }[kind];
    const label = kind === 'region' ? place.name.toUpperCase() : place.name;
    const halfWidth = ctx.measureText(label).width / 2 + 4;
    if (!reserveMapLabel(occupied, x, y, halfWidth)) continue;
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#182b36';
    ctx.strokeText(label, x, y);
    ctx.fillStyle = {
      city: '#d8e4e9', place: '#a8bfca', region: '#a1b6be', water: '#8faebc',
    }[kind];
    ctx.fillText(label, x, y);
  }
}

function formatCoordinate(value, positive, negative) {
  return `${Math.abs(value).toFixed(3)}° ${value < 0 ? negative : positive}`;
}

function groupNearbyMarkers(points) {
  const groups = [];
  for (const point of points) {
    const nearby = groups.find(({ x, y }) => (point.x - x) ** 2 + (point.y - y) ** 2 <= clusterDistance ** 2);
    if (!nearby) {
      groups.push({ x: point.x, y: point.y, members: [point.index] });
      continue;
    }
    const size = nearby.members.push(point.index);
    nearby.x += (point.x - nearby.x) / size;
    nearby.y += (point.y - nearby.y) / size;
  }
  return groups.filter(({ members }) => members.length > 1);
}

function renderAircraftClusters(groups, scale) {
  const previous = new Map(Array.from(clusterLayer.children, (button) => [button.dataset.members, button]));
  const focused = document.activeElement;
  for (const { x, y, members } of groups) {
    const key = members.map((index) => aircraftInView[index].id).sort().join(',');
    let button = previous.get(key);
    if (!button) {
      button = document.createElement('button');
      button.type = 'button';
      button.className = 'map-cluster';
      button.dataset.members = key;
      button.textContent = number.format(members.length);
      button.setAttribute('aria-label', `Zoom in on group of ${button.textContent} aircraft`);
      clusterLayer.append(button);
    }
    button.style.left = `${Math.max(22, Math.min(view.width - 22, x))}px`;
    button.style.top = `${Math.max(22, Math.min(view.height - 22, y))}px`;
    const { lat, lon } = coordinatesAtPoint(x, y, scale);
    button.onclick = () => {
      showMarkerDetails = false;
      view.zoom = Math.min(maxZoom, view.zoom * 1.65);
      moveCenter(lat, lon);
    };
    for (const index of members) markerLayer.children[index].hidden = true;
    previous.delete(key);
  }
  for (const button of previous.values()) {
    button.remove();
    if (button === focused) map.focus({ preventScroll: true });
  }
}

function drawMap() {
  nextFrame = null;
  if (!view.width || !view.height) return;
  const scale = pixelsPerDegree();
  const center = project(activeLocation.lat, activeLocation.lon);
  ctx.fillStyle = '#132936';
  ctx.fillRect(0, 0, view.width, view.height);
  drawGeography(scale, center);
  drawRadar(center, scale);
  drawAirportRadius(scale);
  drawReplayTrail(scale);

  const selectedIndex = aircraftInView.indexOf(selectedAircraft);
  const points = aircraftInView.map((aircraft) => project(aircraft.lat, aircraft.lon, scale));
  const clusterCandidates = [];
  points.forEach(({ x, y }, index) => {
    const button = markerLayer.children[index];
    button.style.left = `${x}px`;
    button.style.top = `${y}px`;
    button.hidden = x < 8 || x > view.width - 8 || y < 8 || y > view.height - 8;
    if (!button.hidden && !(showMarkerDetails && index === selectedIndex) && button !== document.activeElement) {
      clusterCandidates.push({ x, y, index });
    }
  });
  const clusters = view.zoom < clusterZoomLimit ? groupNearbyMarkers(clusterCandidates) : [];
  renderAircraftClusters(clusters, scale);
  drawPlaces([...points.filter((_, index) => !markerLayer.children[index].hidden), ...clusters], scale);
  drawSpeedArrows(points);

  markerDetails.hidden = !showMarkerDetails || selectedIndex === -1 || markerLayer.children[selectedIndex].hidden;
  if (!markerDetails.hidden) {
    const { x, y } = points[selectedIndex];
    const left = Math.max(8, Math.min(x - markerDetails.offsetWidth / 2, view.width - markerDetails.offsetWidth - 8));
    const height = markerDetails.offsetHeight;
    const labelAbove = speedOverlay.checked && markerLayer.children[selectedIndex].classList.contains('is-vector-south');
    const above = y - height - (labelAbove ? 48 : 28);
    const top = above >= 8 ? above : Math.min(y + 45, Math.max(8, view.height - height - 8));
    markerDetails.style.left = `${left}px`;
    markerDetails.style.top = `${top}px`;
  }

  const scaleKm = [1, 2, 5, 10, 20, 50].findLast((km) => km * scale / kmPerLatitudeDegree <= 115) ?? 0.5;
  scaleBar.style.width = `${scaleKm * scale / kmPerLatitudeDegree}px`;
  scaleLabel.textContent = `${scaleKm} km`;
  coordinates.textContent = `${formatCoordinate(view.lat, 'N', 'S')}  ${formatCoordinate(view.lon, 'E', 'W')}`;
  zoomIn.disabled = view.zoom >= maxZoom;
  zoomOut.disabled = view.zoom <= minZoom;
  updateMapSearchControls();
}

function mapCenterChanged() {
  return view.lat.toFixed(5) !== activeLocation.lat.toFixed(5) || view.lon.toFixed(5) !== activeLocation.lon.toFixed(5);
}

function updateMapSearchControls() {
  searchAreaButton.hidden = !liveAircraftEnabled || pickingSpot || Boolean(replayRecording) || !mapCenterChanged();
  searchAreaButton.disabled = Boolean(currentRequest);
  mapPickButton.disabled = Boolean(currentRequest);
}

function setMapPicking(enabled) {
  if (enabled === pickingSpot) return;
  pickingSpot = enabled;
  pickPress = undefined;
  map.classList.toggle('is-picking-spot', enabled);
  mapPickButton.textContent = enabled ? 'Cancel picking' : 'Pick a spot on the map';
  mapPickTarget.hidden = !enabled;
  mapPickInstructions.textContent = enabled ? 'Click or tap a spot. Press Enter to pick the map center or Escape to cancel.' : '';
  updateMapSearchControls();
}

function pickMapSpot(x, y) {
  if (!pickingSpot || currentRequest || !view.width || !view.height) return;
  const { lat, lon } = coordinatesAtPoint(x, y);
  const picked = coordinateLocation('map', lat, lon);
  setMapPicking(false);
  setNotice(locationStatus, '');
  showLocation(picked, picked.mapKey);
  map.focus({ preventScroll: true });
  refreshAircraft();
}

function requestDraw() {
  if (nextFrame === null) nextFrame = requestAnimationFrame(drawMap);
}

function updateSpeedOverlay() {
  map.classList.toggle('has-speed-overlay', speedOverlay.checked);
  speedLegend.hidden = !speedOverlay.checked;
  updateRefreshNotice();
  requestDraw();
}

function updateAirportOverlay() {
  airportSource.hidden = !airportOverlay.checked;
  airportSummary.hidden = !airportOverlay.checked;
  airportWeatherCard.hidden = !airportOverlay.checked;
  if (!airportOverlay.checked) {
    airportMarkerLayer.replaceChildren();
    selectAirport('');
  }
  requestDraw();
}

function selectAirport(key, opener) {
  selectedAirport = key;
  weatherAirport.value = key;
  airportDetailsOpener = opener;
  airportDetails.hidden = !key;
  airportRadiusOutline = undefined;
  if (key) {
    const [code, name, lat, lon] = mapAirports[Number(key)];
    airportCode.textContent = code;
    airportName.textContent = name;
    airportLocation.textContent = `${formatCoordinate(lat, 'N', 'S')} · ${formatCoordinate(lon, 'E', 'W')}`;
    airportRadiusOutline = circleOutline({ lat, lon }, airportTrafficRadiusKm);
    updateAirportTraffic();
  }
  requestDraw();
  selectAirportWeather(key);
}

function updateAirportTraffic() {
  if (!selectedAirport) return;
  const [, , lat, lon] = mapAirports[Number(selectedAirport)];
  const center = { lat, lon };
  const count = aircraftInView.filter((aircraft) => distanceFromLocation(aircraft, center) <= airportTrafficRadiusKm).length;
  const text = `${number.format(count)} aircraft within ${airportTrafficRadiusKm} km · map data`;
  if (airportTraffic.textContent !== text) airportTraffic.textContent = text;
}

function closeAirportDetails() {
  const opener = airportDetailsOpener?.isConnected ? airportDetailsOpener : weatherAirport;
  selectAirport('');
  opener.focus({ preventScroll: true });
}

async function selectAirportWeather(key) {
  airportWeatherRequest?.abort();
  airportWeatherRequest = undefined;
  airportWeatherReport.hidden = true;
  if (!key) {
    setNotice(airportWeatherStatus, 'Select an airport to see its latest report.');
    return;
  }

  const [code, , , , station = code] = mapAirports[Number(key)];
  if (offline) {
    setNotice(airportWeatherStatus, 'Airport weather unavailable. Start the local server to load reports.');
    return;
  }
  const unavailable = `Weather unavailable for ${code}. No report from the last 2 hours.`;
  if (!/^[A-Z]{4}$/.test(station)) {
    setNotice(airportWeatherStatus, `Weather unavailable for ${code}. No METAR station is listed.`);
    return;
  }

  const controller = new AbortController();
  airportWeatherRequest = controller;
  setNotice(airportWeatherStatus, `Loading the latest report for ${code}…`);
  try {
    const params = new URLSearchParams({ station });
    const response = await fetch(`/api/airport-weather?${params}`, { signal: controller.signal });
    if (response.status === 404) throw new Error('Restart the local server with python3 server.py to load airport weather.');
    if (!response.ok) throw new Error('Couldn’t reach the Aviation Weather Center.');
    const { report } = await response.json();
    if (airportWeatherRequest !== controller) return;
    if (report === null) {
      setNotice(airportWeatherStatus, unavailable);
      return;
    }

    const direction = report.windDirection;
    const speed = report.windSpeedKt;
    const gust = report.windGustKt;
    const wind = [direction === 'VRB' ? 'Variable' : Number.isFinite(direction) ? `${String(direction).padStart(3, '0')}° true` : '',
      Number.isFinite(speed) ? `${speed} kt` : '', Number.isFinite(gust) ? `gusts ${gust} kt` : ''].filter(Boolean);
    const observed = new Date(report.observedAt);
    if (!Number.isFinite(observed.valueOf())) throw new Error('The report has no valid observation time.');
    airportWind.textContent = speed === 0 && !gust ? 'Calm' : wind.join(' · ') || 'Unavailable';
    airportVisibility.textContent = report.visibility ?? 'Unavailable';
    airportObserved.dateTime = observed.toISOString();
    airportObserved.textContent = formatSnapshotTime(observed);
    airportWeatherReport.hidden = false;
    setNotice(airportWeatherStatus, `Latest METAR for ${code} (${station}).`);
  } catch (error) {
    if (airportWeatherRequest === controller) setNotice(airportWeatherStatus, `Weather unavailable for ${code}. ${error.message}`);
  } finally {
    if (airportWeatherRequest === controller) airportWeatherRequest = undefined;
  }
}

function moveCenter(lat, lon) {
  if (replayRecording) {
    view.lat = Math.max(-90, Math.min(90, lat));
    view.lon = wrapLongitude(lon);
    requestDraw();
    return;
  }
  // Keep the view within the region around the selected location.
  const latitudeLimit = Math.max(0.34, radiusExtent.lat);
  const longitudeLimit = Math.max(0.58, radiusExtent.lon);
  const north = Math.min(90, activeLocation.lat + latitudeLimit);
  const south = Math.max(-90, activeLocation.lat - latitudeLimit);
  const offset = Math.max(-longitudeLimit, Math.min(longitudeLimit, wrapLongitude(lon - activeLocation.lon)));
  view.lat = Math.max(south, Math.min(north, lat));
  view.lon = wrapLongitude(activeLocation.lon + offset);
  requestDraw();
}

function panBy(dx, dy) {
  const scale = pixelsPerDegree();
  if (scale) moveCenter(view.lat + dy / scale, view.lon - dx / (scale * longitudeFactor));
}

function changeZoom(factor, x = view.width / 2, y = view.height / 2) {
  if (!view.width || !view.height) return;
  const before = pixelsPerDegree();
  view.zoom = Math.max(minZoom, Math.min(maxZoom, view.zoom * factor));
  const delta = 1 / before - 1 / pixelsPerDegree();
  moveCenter(view.lat - (y - view.height / 2) * delta, view.lon + (x - view.width / 2) * delta / longitudeFactor);
}

function altitudeText({ altitudeFeet }) {
  if (!Number.isFinite(altitudeFeet)) return replayRecording ? '' : 'Unavailable';
  if (!altitudeMeters.checked) return `${number.format(altitudeFeet)} ft`;
  const meters = Math.round(altitudeFeet * metersPerFoot) || 0;
  return `${number.format(meters)} m`;
}

function verticalMotionText(rate) {
  if (!Number.isFinite(rate)) return 'Unknown';
  if (Math.abs(rate) <= levelRateMps) return 'Approximately level';
  return rate > 0 ? 'Climbing' : 'Descending';
}

function renderAltitudeChart(aircraft) {
  const counts = { low: 0, middle: 0, high: 0, missing: 0 };
  for (const { altitudeFeet } of aircraft) {
    if (!Number.isFinite(altitudeFeet)) counts.missing += 1;
    else if (altitudeFeet < 10000) counts.low += 1;
    else if (altitudeFeet <= 30000) counts.middle += 1;
    else counts.high += 1;
  }

  const scale = Math.max(1, ...Object.values(counts));
  for (const band of altitudeBands) {
    const count = counts[band.dataset.altitudeBand];
    band.querySelector('.altitude-count').textContent = number.format(count);
    band.querySelector('.altitude-bar').style.setProperty('--altitude-bar-width', `${100 * count / scale}%`);
  }
}

function renderReplayAltitudeChart() {
  const track = replayTracks?.get(replaySelectedId);
  replayAltitudeChart.hidden = !track;
  if (!track) return;

  const factor = altitudeMeters.checked ? metersPerFoot : 1;
  const altitudes = track.map((sample) => {
    if (!sample) return undefined;
    return Number.isFinite(sample.altitudeFeet) ? sample.altitudeFeet * factor : null;
  });
  const reported = altitudes.filter(Number.isFinite);
  replayAltitudeGraph.hidden = !reported.length;
  replayAltitudeMissing.hidden = Boolean(reported.length);
  if (!reported.length) {
    replayAltitudeReading.textContent = '';
    return;
  }

  const time = formatReplayTime(replaySecond);
  const sample = track[replaySecond];
  const altitude = sample ? altitudeText(sample) : '';
  replayAltitudeReading.textContent = altitude ? `${time} · ${altitude}` : time;
  replayAltitudeTime.value = replaySecond;
  replayAltitudeTime.setAttribute('aria-valuetext', `${time} of ${formatReplayTime(replayDuration)}${altitude ? `, altitude ${altitude}` : ''}`);

  const unit = altitudeMeters.checked ? 'm' : 'ft';
  const step = altitudeMeters.checked ? 500 : 1000;
  const low = Math.floor(Math.min(...reported) / step) * step;
  const high = Math.max(low + step, Math.ceil(Math.max(...reported) / step) * step);
  replayAltitudeHigh.textContent = `${number.format(high)} ${unit}`;
  replayAltitudeLow.textContent = `${number.format(low)} ${unit}`;
  drawReplayAltitude(track, altitudes, low, high);
}

function drawReplayAltitude(track, altitudes, low, high) {
  const { width, height } = replayAltitudeCanvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  const pixelWidth = Math.round(width * ratio);
  const pixelHeight = Math.round(height * ratio);
  if (!pixelWidth || !pixelHeight) return;
  if (replayAltitudeCanvas.width !== pixelWidth) replayAltitudeCanvas.width = pixelWidth;
  if (replayAltitudeCanvas.height !== pixelHeight) replayAltitudeCanvas.height = pixelHeight;

  const plot = replayAltitudeContext;
  const left = replayPlotInset;
  const top = replayPlotInset;
  const right = width - replayPlotInset;
  const bottom = height - replayPlotInset;
  const xAt = (second) => left + (right - left) * second / replayDuration;
  const yAt = (altitude) => bottom - (bottom - top) * (altitude - low) / (high - low);
  plot.setTransform(ratio, 0, 0, ratio, 0, 0);
  plot.clearRect(0, 0, width, height);
  if (replayRecording) {
    plot.fillStyle = '#d99e5336';
    let previousSecond = 0;
    track.forEach((sample, second) => {
      if (!sample) return;
      if (sample.gapBefore) plot.fillRect(xAt(previousSecond), top, xAt(second) - xAt(previousSecond), bottom - top);
      previousSecond = second;
    });
  }
  plot.beginPath();
  for (const y of [top, (top + bottom) / 2, bottom]) {
    plot.moveTo(left, y);
    plot.lineTo(right, y);
  }
  plot.strokeStyle = '#334256';
  plot.lineWidth = 1;
  plot.stroke();

  plot.beginPath();
  let connected = false;
  for (const [second, altitude] of altitudes.entries()) {
    if (altitude === undefined) continue;
    if (altitude !== null) {
      if (connected && !track[second].gapBefore) plot.lineTo(xAt(second), yAt(altitude));
      else plot.moveTo(xAt(second), yAt(altitude));
    }
    connected = altitude !== null;
  }
  plot.strokeStyle = '#65f0cb';
  plot.lineWidth = 2;
  plot.stroke();
  if (replayRecording) {
    plot.fillStyle = '#65f0cb';
    altitudes.forEach((value, second) => {
      if (!Number.isFinite(value)) return;
      plot.beginPath();
      plot.arc(xAt(second), yAt(value), 2.5, 0, 2 * Math.PI);
      plot.fill();
    });
  }

  const x = xAt(replaySecond);
  plot.beginPath();
  plot.moveTo(x, top);
  plot.lineTo(x, bottom);
  plot.strokeStyle = '#a1afc2';
  plot.lineWidth = 1;
  plot.stroke();

  const altitude = altitudes[replaySecond];
  if (!Number.isFinite(altitude)) return;
  plot.beginPath();
  plot.arc(x, yAt(altitude), 4.5, 0, 2 * Math.PI);
  plot.fillStyle = '#f1f5fa';
  plot.fill();
}

function positionAge({ positionTime }, now) {
  return Number.isInteger(positionTime) && positionTime > 0 ? Math.max(0, Math.floor(now - positionTime)) : null;
}

function positionAgeText(age) {
  if (age === null) return 'Position updated · Unknown';
  return `Position updated ${number.format(age)} ${age === 1 ? 'second' : 'seconds'} ago`;
}

function updateSelectedPositionAge(now = Date.now() / 1000) {
  if (!selectedAircraft) return;
  const text = positionAgeText(positionAge(selectedAircraft, now));
  selectedPositionAge.textContent = text;
  markerDetails.querySelector('.popup-position-age').textContent = text;
}

function updatePositionAges() {
  const now = Date.now() / 1000;
  const livePositions = !replayTracks && Boolean(lastSnapshot);
  let hasOlderPosition = false;
  aircraftInView.forEach((aircraft, index) => {
    const age = positionAge(aircraft, now);
    const text = positionAgeText(age);
    const older = livePositions && age !== null && age >= olderPositionSeconds;
    const marker = markerLayer.children[index];
    marker.title = text;
    marker.classList.toggle('is-position-old', older);
    aircraftRows.get(aircraft.id).querySelector('.aircraft-position-age').textContent = age === null ? '' : text;
    hasOlderPosition ||= older;
  });
  positionAgeKey.hidden = !hasOlderPosition;
  updateSelectedPositionAge(now);
}

function updateSelection(aircraft) {
  selectedAircraft = aircraft;
  selectedPositionAge.hidden = !aircraft;
  if (replayTracks && aircraft) replaySelectedId = aircraft.id;
  renderReplayAltitudeChart();
  updateRecordingControls();
  for (const button of document.querySelectorAll('[data-aircraft-id]')) {
    button.setAttribute('aria-pressed', String(button.dataset.aircraftId === aircraft?.id));
  }
  if (!aircraft) {
    const message = document.createElement('p');
    message.className = 'empty-details';
    const replaySelection = replayTracks?.get(replaySelectedId)?.[replaySecond];
    if (replayRecording) {
      message.textContent = `No recorded position for ${replayRecording.callsign} at this time.`;
    } else if (replaySelection) {
      message.textContent = hideGround.checked && replaySelection.onGround
        ? `${replaySelection.callsign} is hidden by the ground filter.`
        : `${replaySelection.callsign} is outside the selected radius at this time.`;
    } else {
      message.textContent = hideGround.checked
        ? 'No airborne aircraft from this snapshot are within the selected radius.'
        : 'No aircraft from this snapshot are within the selected radius.';
    }
    aircraftDetails.replaceChildren(message);
    markerDetails.replaceChildren();
    return;
  }
  const track = aircraft.heading;
  const trackText = track === null ? (replayRecording ? '' : 'Unavailable') : `${number.format(track)}°`;
  const cardinal = track === null ? '' : travelDirection(track);
  const verticalMotion = verticalMotionText(aircraft.verticalRateMps);
  aircraftDetails.innerHTML = `
    <p class="detail-callsign"></p>
    <dl class="metrics">
      <div><dt>${icon('altitude')}Altitude</dt><dd></dd></div>
      <div><dt>${icon('direction')}Track</dt><dd></dd></div>
      <div class="vertical-motion"><dt>Vertical motion</dt><dd></dd></div>
    </dl>`;
  aircraftDetails.querySelector('.detail-callsign').textContent = aircraft.callsign;
  if (aircraft.onGround) {
    const status = document.createElement('small');
    status.className = 'ground-status';
    status.textContent = 'On ground';
    aircraftDetails.querySelector('.detail-callsign').after(status);
  }
  const [altitudeValue, trackValue, verticalMotionValue] = aircraftDetails.querySelectorAll('dd');
  altitudeValue.textContent = altitudeText(aircraft);
  trackValue.textContent = trackText;
  verticalMotionValue.textContent = verticalMotion;
  if (cardinal) {
    const label = document.createElement('small');
    label.textContent = ` ${cardinal}`;
    trackValue.append(label);
  }
  markerDetails.innerHTML = `
    <strong></strong>
    <span>Altitude <b></b></span>
    <span>Track <b></b></span>
    <span class="popup-vertical-motion">Vertical motion <b></b></span>
    <span class="popup-position-age"></span>`;
  markerDetails.querySelector('strong').textContent = aircraft.onGround ? `${aircraft.callsign} · On ground` : aircraft.callsign;
  const [popupAltitude, popupTrack, popupVerticalMotion] = markerDetails.querySelectorAll('b');
  popupAltitude.textContent = altitudeText(aircraft);
  popupTrack.textContent = trackText;
  popupVerticalMotion.textContent = verticalMotion;
  updateSelectedPositionAge();
}

function selectAircraft(aircraft) {
  flightDetailsDismissed = false;
  flightDetails.hidden = false;
  showMarkerDetails = true;
  if (selectedAircraft !== aircraft) updateSelection(aircraft);
  if (replayTracks) keepAircraftOnMap(aircraft);
  else moveCenter(aircraft.lat, aircraft.lon);
  requestDraw();
}

function closeFlightDetails(event) {
  if (event.key !== 'Escape' || event.defaultPrevented || flightDetails.hidden || (!selectedAircraft && !replaySelectedId)) return;
  if (event.target === callsignSearch && callsignSearch.value) return;
  event.preventDefault();
  flightDetailsDismissed = true;
  flightDetails.hidden = true;
  showMarkerDetails = false;
  const opener = flightDetailsOpener?.getClientRects().length
    ? flightDetailsOpener
    : aircraftList.querySelector('[aria-pressed="true"]') ?? map;
  opener.focus();
  requestDraw();
}

function keepAircraftOnMap(aircraft) {
  const { x, y } = project(aircraft.lat, aircraft.lon);
  if (view.width && (x < 42 || x > view.width - 48 || y < 42 || y > view.height - 60)) {
    moveCenter(aircraft.lat, aircraft.lon);
  }
}

function createAircraftControls(id) {
  const openDetails = (event, opener = event.currentTarget) => {
    flightDetailsOpener = opener;
    selectAircraft(aircraftInView.find((flight) => flight.id === id));
    if (event.detail === 0) flightDetailsTitle.focus();
  };
  const marker = document.createElement('button');
  marker.type = 'button';
  marker.className = 'map-marker';
  marker.dataset.aircraftId = id;
  marker.innerHTML = '<span class="marker-disc"></span><span class="marker-label" aria-hidden="true"></span>';
  marker.setAttribute('aria-controls', 'flight-details');
  marker.addEventListener('click', openDetails);

  const row = document.createElement('tr');
  row.className = 'aircraft-row';
  row.innerHTML = `
    <td><button class="aircraft-select" type="button" aria-controls="flight-details"></button></td>
    <td class="aircraft-altitude"></td>
    <td class="aircraft-speed"></td>
    <td class="aircraft-distance"></td>
    <td><span class="aircraft-observation"></span><span class="aircraft-position-age"></span></td>`;
  const button = row.querySelector('.aircraft-select');
  button.dataset.aircraftId = id;
  row.addEventListener('click', (event) => {
    openDetails(event, button);
    if (narrowLayout.matches && event.detail !== 0) {
      const target = activeCallsignQuery() ? map : flightDetails;
      target.scrollIntoView({ block: 'nearest' });
    }
  });
  return { marker, row };
}

function compareAircraftRows(a, b) {
  const direction = aircraftSortDirection === 'ascending' ? 1 : -1;
  const callsigns = callsignOrder.compare(a.callsign, b.callsign);
  if (aircraftSortKey === 'callsign') return direction * callsigns;
  const first = a[aircraftSortKey];
  const second = b[aircraftSortKey];
  const firstMissing = !Number.isFinite(first);
  const secondMissing = !Number.isFinite(second);
  if (firstMissing !== secondMissing) return firstMissing ? 1 : -1;
  return (firstMissing ? 0 : direction * (first - second)) || callsigns;
}

function sortAircraftRows() {
  [...aircraftInView].sort(compareAircraftRows).forEach((flight, index) => {
    const row = aircraftRows.get(flight.id);
    if (aircraftList.children[index] !== row) aircraftList.insertBefore(row, aircraftList.children[index] ?? null);
  });
}

function changeAircraftSort(event) {
  const key = event.currentTarget.dataset.sort;
  aircraftSortDirection = key === aircraftSortKey && aircraftSortDirection === 'ascending' ? 'descending' : 'ascending';
  aircraftSortKey = key;
  for (const button of aircraftSortButtons) {
    const header = button.closest('th');
    if (button.dataset.sort === key) header.setAttribute('aria-sort', aircraftSortDirection);
    else header.removeAttribute('aria-sort');
  }
  sortAircraftRows();
}

function renderAircraft(aircraft) {
  const replay = replayTracks !== null;
  const live = !replay && lastSnapshot !== null;
  const selectionId = replaySelectedId ?? selectedAircraft?.id;
  const selected = aircraft.find((flight) => flight.id === selectionId);
  const focused = document.activeElement;
  const previous = new Map(aircraftInView.map((flight, index) => [flight.id, {
    flight, marker: markerLayer.children[index],
  }]));
  aircraftInView = aircraft;
  updateAirportTraffic();
  showMarkerDetails = showMarkerDetails && replay && Boolean(selected);
  markerLayer.classList.toggle('is-live', live);
  document.querySelector('#aircraft-title').textContent = replay ? 'Replay aircraft' : live ? 'Nearby aircraft' : 'Demo aircraft';
  document.querySelector('#aircraft-count').textContent = `${aircraft.length} shown`;
  renderAltitudeChart(aircraft);
  aircraftTableScroll.hidden = !aircraft.length;

  aircraft.forEach((flight, index) => {
    const existing = previous.get(flight.id);
    const { marker, row } = existing
      ? { marker: existing.marker, row: aircraftRows.get(flight.id) }
      : createAircraftControls(flight.id);
    aircraftRows.set(flight.id, row);
    if (!existing || (existing.flight.heading === null) !== (flight.heading === null)) {
      const glyph = icon(flight.heading === null ? 'center' : 'plane');
      marker.querySelector('.marker-disc').innerHTML = glyph;
    }
    const kind = replay ? 'replay' : live ? 'live' : 'demo';
    marker.setAttribute('aria-label', `${flight.callsign}, ${kind} aircraft`);
    marker.querySelector('.marker-label').textContent = flight.callsign;
    marker.style.setProperty('--track', `${flight.heading ?? 0}deg`);
    row.querySelector('.aircraft-select').textContent = flight.callsign;
    row.querySelector('.aircraft-distance').textContent = `${distanceNumber.format(flight.distanceKm)} km`;
    row.querySelector('.aircraft-altitude').textContent = altitudeText(flight);
    row.querySelector('.aircraft-speed').textContent = Number.isFinite(flight.groundSpeedMps)
      ? `${number.format(Math.round(flight.groundSpeedMps * knotsPerMeterPerSecond))} kt`
      : 'Unknown';
    const observation = row.querySelector('.aircraft-observation');
    const date = new Date(flight.positionTime * 1000);
    if (Number.isInteger(flight.positionTime) && flight.positionTime > 0 && Number.isFinite(date.valueOf())) {
      observation.textContent = observationClock.format(date);
      observation.title = date.toISOString().replace('T', ' ').replace('.000Z', ' UTC');
    } else {
      observation.textContent = 'Unknown';
      observation.removeAttribute('title');
    }
    if (markerLayer.children[index] !== marker) markerLayer.insertBefore(marker, markerLayer.children[index] ?? null);
    previous.delete(flight.id);
  });
  for (const [id, { marker }] of previous) {
    marker.remove();
    aircraftRows.get(id).remove();
    aircraftRows.delete(id);
  }
  sortAircraftRows();
  if (focused?.isConnected && document.activeElement !== focused) focused.focus({ preventScroll: true });
  updateSelection(selected ?? (replaySelectedId ? undefined : aircraft[0]));
  updatePositionAges();
  requestDraw();
}

function setNotice(element, message, error = false) {
  element.textContent = message;
  element.classList.toggle('is-error', error);
}

function resetMap() {
  showMarkerDetails = false;
  view.zoom = 1;
  moveCenter(activeLocation.lat, activeLocation.lon);
}

function formatSnapshotTime(date) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: activeLocation.timeZone, month: 'short', day: 'numeric',
    hour: 'numeric', minute: '2-digit', second: '2-digit', timeZoneName: 'short',
  }).format(date);
}

function updateRecordingControls() {
  const live = liveAircraftEnabled && !replayTracks && Boolean(lastSnapshot);
  const active = Boolean(recording?.active);
  const ready = !active && recording?.observations.length >= 2;
  recordingControls.hidden = !live && !recording;
  startRecordingButton.hidden = !live || active;
  startRecordingButton.disabled = !/^[0-9a-f]{6}$/.test(selectedAircraft?.id) || Boolean(currentRequest);
  stopRecordingButton.hidden = !active;
  replayRecordingButton.hidden = !ready;
  replayRecordingButton.disabled = Boolean(currentRequest);
  if (!recording) return;

  const count = recording.observations.length;
  const phase = active ? 'Recording' : 'Recording stopped for';
  const summary = `${phase} ${recording.callsign} · ${count} ${count === 1 ? 'observation' : 'observations'}.`;
  const schedule = active ? `Checks ${recording.source} about every 30 seconds.` : '';
  setNotice(recordingStatus, [summary, recording.message, schedule].filter(Boolean).join(' '), recording.error);
}

function stopRecording(message, error = false) {
  if (!recording?.active) return;
  recording.active = false;
  clearTimeout(recording.nextPoll);
  clearTimeout(recording.endTimer);
  recording.controller?.abort();
  const needsPositions = recording.observations.length < 2;
  const lastResult = needsPositions && !error ? recording.message : '';
  const eligibility = needsPositions
    ? 'Replay needs 2 positions with different times. Refresh, choose a moving aircraft with a recently updated position, and wait for 2 observations.' : '';
  recording.message = [message, lastResult, eligibility].filter(Boolean).join(' ');
  recording.error = error || (needsPositions && recording.error);
  updateRecordingControls();
  if (document.activeElement === stopRecordingButton) {
    const nextButton = replayRecordingButton.hidden ? startRecordingButton : replayRecordingButton;
    if (!nextButton.hidden) nextButton.focus();
  }
}

function saveObservation(session, observation) {
  const last = session.observations.at(-1);
  if (!observation || observation.id !== session.id || !Number.isInteger(observation.positionTime)
      || !Number.isFinite(observation.lat) || !Number.isFinite(observation.lon)
      || Math.abs(observation.lat) > 90 || Math.abs(observation.lon) > 180
      || observation.positionTime <= (last?.positionTime ?? 0)) return false;

  const first = session.observations[0]?.positionTime ?? observation.positionTime;
  if (observation.positionTime - first > recordingDuration / 1000) return false;
  const gapBefore = Boolean(last && (session.missed || observation.positionTime - last.positionTime > gapThreshold));
  session.observations.push({
    ...observation,
    altitudeFeet: Number.isFinite(observation.altitudeFeet) ? observation.altitudeFeet : null,
    heading: Number.isFinite(observation.heading) ? observation.heading : null,
    gapBefore,
  });
  session.missed = false;
  return true;
}

async function pollRecording(session) {
  if (!session.active) return;
  if (performance.now() >= session.deadline) {
    stopRecording('Reached the 10-minute limit.');
    return;
  }
  const controller = new AbortController();
  session.controller = controller;
  try {
    const response = await fetch(`/api/aircraft/observation?${new URLSearchParams({ icao24: session.id })}`, {
      cache: 'no-store', signal: controller.signal,
    });
    if (!session.active) return;
    if (response.status === 404) {
      stopRecording('Restart the local server with python3 server.py to use live recording.', true);
      return;
    }
    const payload = await response.json();
    if (!session.active) return;
    if (response.status === 429) {
      stopRecording(payload.error || `${session.source}’s request limit was reached.`, true);
      return;
    }
    if (!response.ok) throw new Error(payload.error || `Couldn’t fetch an observation from ${session.source}.`);
    if (payload.source !== session.source || !Object.hasOwn(payload, 'observation')) {
      throw new Error('The server returned an unreadable aircraft observation.');
    }
    if (performance.now() >= session.deadline) {
      stopRecording('Reached the 10-minute limit.');
      return;
    }
    const saved = saveObservation(session, payload.observation);
    session.missed = !saved;
    session.message = saved ? '' : `${session.source} hasn’t returned a new position for this aircraft.`;
    session.error = false;
  } catch (error) {
    if (!session.active) return;
    session.missed = true;
    const reason = error instanceof TypeError ? 'Couldn’t reach the local server.' : error.message;
    session.message = reason;
    session.error = true;
  } finally {
    session.controller = null;
    if (session.active) {
      session.nextPoll = setTimeout(() => pollRecording(session), recordingInterval);
      updateRecordingControls();
    }
  }
}

function startRecording() {
  if (!liveAircraftEnabled || replayTracks || !lastSnapshot || currentRequest || recording?.active
      || !/^[0-9a-f]{6}$/.test(selectedAircraft?.id)) return;
  const session = {
    id: selectedAircraft.id, callsign: selectedAircraft.callsign, source: lastSnapshot.source,
    location: activeLocation, mapKey: activeMapKey,
    active: true, deadline: performance.now() + recordingDuration, observations: [],
    missed: false, error: false, message: `Waiting for the first position from ${lastSnapshot.source}.`,
  };
  recording = session;
  session.endTimer = setTimeout(() => stopRecording('Reached the 10-minute limit.'), recordingDuration);
  const age = positionAge(selectedAircraft, Date.now() / 1000);
  const saved = age !== null && age < olderPositionSeconds && saveObservation(session, selectedAircraft);
  if (saved) {
    session.message = 'Saved the recent position shown on the map.';
    session.nextPoll = setTimeout(() => pollRecording(session), recordingInterval);
  }
  updateRecordingControls();
  stopRecordingButton.focus();
  if (!saved) pollRecording(session);
}

function demoSnapshot() {
  return demoAircraft.map(({ latOffset, lonOffset, ...sample }) => ({
    ...sample,
    groundSpeedMps: sample.onGround ? 0 : replayMotion[sample.id].speedKmh / 3.6,
    lat: Math.max(-90, Math.min(90, activeLocation.lat + latOffset)),
    lon: wrapLongitude(activeLocation.lon + lonOffset),
  }));
}

function buildReplayTracks() {
  const tracks = new Map();
  for (const plane of demoSnapshot()) {
    if (plane.onGround) {
      tracks.set(plane.id, Array(replayDuration + 1).fill(plane));
      continue;
    }
    const { turnDegrees, altitudeChangeFeet } = replayMotion[plane.id];
    const arcPerSecond = plane.groundSpeedMps / (1000 * earthRadiusKm);
    const verticalRateMps = altitudeChangeFeet * metersPerFoot / replayDuration;
    let position = { lat: plane.lat, lon: plane.lon };
    const track = Array.from({ length: replayDuration + 1 }, (_, second) => {
      const progress = second / replayDuration;
      const heading = (plane.heading + turnDegrees * progress + 360) % 360;
      const sample = {
        ...plane, ...position, heading: Math.round(heading) % 360, verticalRateMps,
        altitudeFeet: Math.round(plane.altitudeFeet + altitudeChangeFeet * progress),
      };
      position = destination(position, heading * radians, arcPerSecond);
      return sample;
    });
    tracks.set(plane.id, track);
  }
  return tracks;
}

function replayViewSettings() {
  return { radiusKm, hideGround: hideGround.checked, altitudeUnit: altitudeMeters.checked ? 'm' : 'ft' };
}

function applyReplayViewSettings(settings) {
  radiusKm = settings.radiusKm;
  radiusSelect.value = radiusKm;
  hideGround.checked = settings.hideGround;
  (settings.altitudeUnit === 'm' ? altitudeMeters : altitudeFeetOption).checked = true;
}

function saveDemoReplay() {
  if (!replayTracks || replayRecording) return;
  const city = citySelect.value;
  const center = Object.hasOwn(cities, city) ? { city } : { lat: activeLocation.lat, lon: activeLocation.lon };
  const tracks = Array.from(replayTracks.values(), (track) => {
    const { id, callsign, onGround = false } = track[0];
    const samples = track.map(({ lat, lon, altitudeFeet, heading, groundSpeedMps, verticalRateMps }) => ({
      lat, lon, altitudeFeet, heading, groundSpeedMps, verticalRateMps: verticalRateMps ?? null,
    }));
    return { id, callsign, onGround, samples };
  });
  const file = {
    format: demoReplayFileFormat, version: 1, center, settings: replayViewSettings(),
    durationSeconds: replayDuration, elapsedSeconds: replaySecond, selectedId: replaySelectedId ?? null, tracks,
  };
  const url = URL.createObjectURL(new Blob([JSON.stringify(file)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'planes-overhead-demo-replay.json';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function numberInRange(value, min, max) {
  return Number.isFinite(value) && value >= min && value <= max;
}

function readDemoReplay(text) {
  let file;
  try {
    file = JSON.parse(text);
  } catch {
    throw new Error('The file isn’t readable JSON. Choose a file downloaded with Save this replay.');
  }
  if (file?.format !== demoReplayFileFormat) {
    throw new Error('Choose a Planes Overhead demo replay downloaded with Save this replay.');
  }
  if (file.version !== 1) throw new Error('This version of the demo replay file is unsupported.');

  const { center, settings, durationSeconds, elapsedSeconds, selectedId, tracks } = file;
  let replayLocation;
  let mapKey;
  if (Object.hasOwn(cities, center?.city)) {
    mapKey = center.city;
    replayLocation = cities[mapKey];
  } else if (numberInRange(center?.lat, -90, 90) && numberInRange(center?.lon, -180, 180)) {
    replayLocation = coordinateLocation('custom', center.lat, center.lon);
    mapKey = replayLocation.mapKey;
  } else {
    throw new Error('The file is missing a valid map center.');
  }
  if (![25, 50, 100].includes(settings?.radiusKm) || typeof settings.hideGround !== 'boolean'
      || !['ft', 'm'].includes(settings.altitudeUnit)) {
    throw new Error('The file has invalid replay settings.');
  }
  if (!Number.isInteger(durationSeconds) || durationSeconds < 1 || durationSeconds > demoReplayDuration
      || !Number.isInteger(elapsedSeconds) || elapsedSeconds < 0 || elapsedSeconds > durationSeconds) {
    throw new Error('The file has an invalid replay timeline.');
  }
  if (!Array.isArray(tracks) || tracks.length < 1 || tracks.length > 32) {
    throw new Error('The file is missing valid aircraft tracks.');
  }

  const replayTracks = new Map();
  for (const track of tracks) {
    if (!track || typeof track.id !== 'string' || !/^demo-[a-z0-9-]{1,40}$/.test(track.id) || replayTracks.has(track.id)
        || typeof track.callsign !== 'string' || !/^[A-Z0-9]{1,16}$/.test(track.callsign) || typeof track.onGround !== 'boolean'
        || !Array.isArray(track.samples) || track.samples.length !== durationSeconds + 1) {
      throw new Error('The file contains an incomplete or invalid aircraft track.');
    }
    const { id, callsign, onGround } = track;
    const samples = track.samples.map((sample) => {
      const { lat, lon, altitudeFeet, heading, groundSpeedMps, verticalRateMps } = sample ?? {};
      if (!numberInRange(lat, -90, 90) || !numberInRange(lon, -180, 180)
          || (altitudeFeet !== null && !numberInRange(altitudeFeet, -100000, 100000))
          || (heading !== null && !numberInRange(heading, 0, 359))
          || (groundSpeedMps !== null && !numberInRange(groundSpeedMps, 0, 1000))
          || (verticalRateMps !== null && !numberInRange(verticalRateMps, -1000, 1000))) {
        throw new Error(`The file contains an invalid observation for ${callsign}.`);
      }
      return { id, callsign, onGround, lat, lon, altitudeFeet, heading, groundSpeedMps, verticalRateMps };
    });
    replayTracks.set(id, samples);
  }
  if (selectedId !== null && !replayTracks.has(selectedId)) {
    throw new Error('The saved aircraft is missing from the replay.');
  }
  return { location: replayLocation, mapKey, settings, durationSeconds, elapsedSeconds, selectedId, tracks: replayTracks };
}

async function importDemoReplay() {
  const [file] = demoReplayFileInput.files;
  if (!file) return;
  setNotice(demoReplayFileStatus, 'Opening demo replay…');
  try {
    if (file.size > demoReplayFileLimit) throw new Error('The replay file is larger than 2 MB. Choose a file downloaded with Save this replay.');
    let text;
    try {
      text = await file.text();
    } catch {
      throw new Error('Couldn’t read the file. Choose it again or try another replay file.');
    }
    if (demoReplayFileInput.files[0] !== file) return;
    const replay = readDemoReplay(text);
    if (currentRequest) throw new Error('Wait for the aircraft refresh to finish, then import the file again.');
    setMapPicking(false);
    locationRequest = null;
    locationButton.disabled = false;
    setNotice(locationStatus, '');
    setReplayMode('demo', replay);
    setNotice(demoReplayFileStatus, 'Demo replay opened at its saved time.');
    replaySlider.focus();
  } catch (error) {
    if (demoReplayFileInput.files[0] === file) {
      setNotice(demoReplayFileStatus, `Couldn’t open the demo replay. ${error.message}`, true);
    }
  } finally {
    if (demoReplayFileInput.files[0] === file) demoReplayFileInput.value = '';
  }
}

function activeCallsignQuery() {
  return replayTracks ? '' : callsignSearch.value.trim().toUpperCase();
}

function renderCurrentAircraft() {
  const aircraft = replayTracks
    ? Array.from(replayTracks.values(), (track) => track[replaySecond])
    : lastSnapshot?.aircraft ?? demoSnapshot();
  const query = activeCallsignQuery();
  const visibleAircraft = aircraft
    .filter((plane) => plane && (replayRecording || !hideGround.checked || !plane.onGround))
    .filter((plane) => !query || plane.callsign.toUpperCase().includes(query))
    .map((plane) => ({ ...plane, distanceKm: distanceFromLocation(plane) }))
    .filter((plane) => replayRecording || plane.distanceKm <= radiusKm)
    .sort((a, b) => a.distanceKm - b.distanceKm || a.callsign.localeCompare(b.callsign));
  const noMatches = Boolean(query && !visibleAircraft.length);
  aircraftSearch.hidden = replayTracks !== null;
  flightDetails.hidden = noMatches || flightDetailsDismissed;
  setNotice(callsignStatus, noMatches ? 'No callsign matches in the current area.' : '');
  renderAircraft(visibleAircraft);
}

function formatReplayTime(second) {
  const minutes = Math.floor(second / 60);
  const seconds = String(second % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

function resolveReplaySecond(second, playing, snapDistance) {
  if (!replayRecording) return second;
  const { observations } = replayRecording;
  const start = observations[0].positionTime;
  const nextIndex = observations.findIndex(({ positionTime }) => positionTime >= start + second);
  const next = observations[nextIndex];
  const nextSecond = next.positionTime - start;
  if (nextSecond === second) return second;
  const previousSecond = observations[nextIndex - 1].positionTime - start;
  if (playing) return next.gapBefore ? second : previousSecond;
  const closest = nextSecond - second < second - previousSecond ? nextSecond : previousSecond;
  // A chart point can fall between screen pixels, even at an observation beside a gap.
  return next.gapBefore && Math.abs(second - closest) > snapDistance ? second : closest;
}

function seekReplay(second, { playing = false, snapDistance = 0 } = {}) {
  second = resolveReplaySecond(second, playing, snapDistance);
  if (playing && second === replaySecond) return;
  replaySecond = second;
  const time = formatReplayTime(second);
  replaySlider.value = second;
  replaySlider.setAttribute('aria-valuetext', `${time} of ${formatReplayTime(replayDuration)}`);
  replayElapsed.textContent = time;
  renderCurrentAircraft();
  if (replayRecording && selectedAircraft) keepAircraftOnMap(selectedAircraft);
  if (nextFrame !== null) cancelAnimationFrame(nextFrame);
  drawMap();
}

function seekFromAltitudeChart(second, snapDistance = 0) {
  pauseReplay();
  seekReplay(second, { snapDistance });
  if (selectedAircraft) selectAircraft(selectedAircraft);
}

function stepRecordedReplay(event) {
  if (!replayRecording) return;
  const forwards = event.key === 'ArrowRight' || event.key === 'ArrowUp';
  const backwards = event.key === 'ArrowLeft' || event.key === 'ArrowDown';
  if (!forwards && !backwards) return;
  event.preventDefault();
  const track = replayTracks.get(replayRecording.id);
  const next = forwards
    ? track.findIndex((sample, index) => sample && index > replaySecond)
    : track.findLastIndex((sample, index) => sample && index < replaySecond);
  if (next < 0) return;
  if (event.currentTarget === replayAltitudeTime) {
    seekFromAltitudeChart(next);
  } else {
    pauseReplay();
    seekReplay(next);
  }
}

function pauseReplay() {
  if (replayFrame !== null) cancelAnimationFrame(replayFrame);
  replayFrame = null;
  replayPlayback.textContent = 'Play';
  aircraftDetails.setAttribute('aria-live', 'polite');
}

function advanceReplay(now) {
  const second = Math.min(replayDuration, Math.floor((now - replayStartedAt) * replaySpeed / 1000));
  if (second > replaySecond) seekReplay(second, { playing: true });
  if (second === replayDuration) pauseReplay();
  else replayFrame = requestAnimationFrame(advanceReplay);
}

function toggleReplayPlayback() {
  if (replayFrame !== null) {
    pauseReplay();
    return;
  }
  if (replaySecond === replayDuration) seekReplay(0);
  aircraftDetails.setAttribute('aria-live', 'off');
  replayPlayback.textContent = 'Pause';
  replayStartedAt = performance.now() - replaySecond * 1000 / replaySpeed;
  replayFrame = requestAnimationFrame(advanceReplay);
}

function setReplayMode(mode, demoFile) {
  pauseReplay();
  flightDetailsDismissed = false;
  flightDetailsOpener = undefined;
  if (replayPreviousView) {
    const { location, mapKey, settings } = replayPreviousView;
    if (settings) {
      applyReplayViewSettings(settings);
      setNotice(demoReplayFileStatus, '');
    }
    applyLocation(location, mapKey);
    replayPreviousView = undefined;
  }
  replayRecording = mode === 'recorded' ? recording : null;
  replayControls.hidden = !mode;
  replayCoverage.hidden = !replayRecording;
  demoReplayActions.hidden = mode !== 'demo';
  replayModeButton.setAttribute('aria-pressed', String(mode === 'demo'));
  replayRecordingButton.setAttribute('aria-pressed', String(Boolean(replayRecording)));
  replayDuration = demoReplayDuration;
  replayTracks = null;
  replaySelectedId = undefined;
  if (replayRecording) {
    replayPreviousView = { location: activeLocation, mapKey: activeMapKey };
    applyLocation(replayRecording.location, replayRecording.mapKey, true);
    const observations = replayRecording.observations;
    const start = observations[0].positionTime;
    const end = observations.at(-1).positionTime;
    replayDuration = end - start;
    const track = Array(replayDuration + 1).fill(null);
    const gaps = [];
    observations.forEach((sample, index) => {
      const elapsed = sample.positionTime - start;
      track[elapsed] = sample;
      if (sample.gapBefore) {
        gaps.push(`${formatReplayTime(observations[index - 1].positionTime - start)}–${formatReplayTime(elapsed)}`);
      }
    });
    replaySelectedId = replayRecording.id;
    replayTracks = new Map([[replaySelectedId, track]]);
    replayRange.textContent = `${replayRecording.callsign} · ${formatSnapshotTime(new Date(start * 1000))} – ${formatSnapshotTime(new Date(end * 1000))}`;
    replayGaps.textContent = gaps.length ? `Coverage gaps at ${gaps.join(', ')}` : 'No missed samples in the recorded range.';
  } else if (demoFile) {
    replayPreviousView = { location: activeLocation, mapKey: activeMapKey, settings: replayViewSettings() };
    applyReplayViewSettings(demoFile.settings);
    applyLocation(demoFile.location, demoFile.mapKey);
    replayDuration = demoFile.durationSeconds;
    replaySelectedId = demoFile.selectedId ?? undefined;
    replayTracks = demoFile.tracks;
  } else if (mode === 'demo') {
    replayTracks = buildReplayTracks();
  }
  replaySlider.max = replayDuration;
  replayAltitudeTime.max = replayDuration;
  replayDurationLabel.textContent = formatReplayTime(replayDuration);
  replayAltitudeMid.textContent = formatReplayTime(Math.round(replayDuration / 2));
  replayAltitudeEnd.textContent = formatReplayTime(replayDuration);
  resetMap();
  if (mode) {
    seekReplay(demoFile?.elapsedSeconds ?? 0);
    if (demoFile && selectedAircraft) keepAircraftOnMap(selectedAircraft);
  } else {
    renderCurrentAircraft();
  }
  updateLiveStatus();
  updateRefreshNotice();
}

function updateAltitudeUnits() {
  for (const aircraft of aircraftInView) {
    aircraftRows.get(aircraft.id).querySelector('.aircraft-altitude').textContent = altitudeText(aircraft);
  }
  if (selectedAircraft) updateSelection(selectedAircraft);
  else renderReplayAltitudeChart();
  requestDraw();
}

function updateLiveStatus() {
  const replay = replayTracks !== null;
  const live = !replay && lastSnapshot !== null;
  const stale = live && Boolean(refreshFailure);
  modeBadge.classList.toggle('is-live', live && !stale);
  const replaySource = replayRecording?.source === 'OpenSky Network' ? 'OpenSky' : replayRecording?.source;
  modeLabel.textContent = replayRecording ? `${replaySource} replay` : replay ? 'Demo replay' : stale ? 'Older live data' : live ? 'Live data' : 'Demo mode';
  demoButton.hidden = !live;
  liveUpdate.hidden = !live;
  adsbCredit.hidden = (replayRecording?.source ?? (live ? lastSnapshot.source : null)) !== 'adsb.lol';
  if (!live) return;

  lastUpdateTime.dateTime = lastSnapshot.updatedAt.toISOString();
  lastUpdateTime.textContent = formatSnapshotTime(lastSnapshot.updatedAt);
  snapshotSource.textContent = `${lastSnapshot.source} snapshot`;
  snapshotTime.dateTime = lastSnapshot.capturedAt.toISOString();
  snapshotTime.textContent = formatSnapshotTime(lastSnapshot.capturedAt);
}

function updateRefreshNotice() {
  if (currentRequest) return;
  if (replayTracks) {
    setNotice(refreshStatus, '');
    return;
  }
  const messages = [];
  const needsVerticalRateUpdate = lastSnapshot?.needsVerticalRateUpdate;
  const needsSpeedUpdate = speedOverlay.checked && lastSnapshot?.aircraft.length > 0
    && lastSnapshot.aircraft.every((plane) => !Object.hasOwn(plane, 'groundSpeedMps'));
  if (offline) messages.push('Start the local server to refresh live aircraft.');
  else if (!liveAircraftEnabled) messages.push('This public preview uses fictional aircraft. Airport weather is available.');
  if (refreshFailure) {
    messages.push('Refresh failed.', lastSnapshot ? 'Showing the last successful snapshot.' : 'Still in Demo mode.', refreshFailure);
  }
  if (lastSnapshot && lastSnapshot.radiusKm < radiusKm) {
    messages.push(`${lastSnapshot.radiusKm} km loaded. Click Refresh for ${radiusKm} km.`);
  }
  if (needsVerticalRateUpdate) {
    messages.push('Vertical motion needs the updated server. Stop it with Control-C, then run python3 server.py again.');
  }
  if (needsSpeedUpdate) messages.push('Speed arrows need the updated server. Restart it with python3 server.py, then refresh.');
  setNotice(refreshStatus, messages.join(' '), Boolean(refreshFailure || needsVerticalRateUpdate || needsSpeedUpdate));
}

function changeRadius() {
  radiusKm = Number(radiusSelect.value);
  updateRadiusOutline();
  resetMap();
  renderCurrentAircraft();
  updateRefreshNotice();
}

async function refreshAircraft(searchedArea = null) {
  if (currentRequest || !liveAircraftEnabled) return;
  setMapPicking(false);
  if (replayTracks) setReplayMode(null);
  const center = searchedArea ?? activeLocation;
  const cityId = center.areaLabel ? 'device' : citySelect.value;
  const requestedRadius = radiusKm;
  const params = new URLSearchParams({ city: cityId, radiusKm: requestedRadius, includeGround: '1' });
  if (cityId === 'device') {
    params.set('lat', center.lat.toFixed(5));
    params.set('lon', center.lon.toFixed(5));
  }
  const controller = new AbortController();
  currentRequest = controller;
  refreshButton.disabled = true;
  replayModeButton.disabled = true;
  updateRecordingControls();
  updateMapSearchControls();
  if (searchedArea) searchAreaButton.textContent = 'Searching…';
  demoButton.hidden = false;
  const area = center.areaLabel ?? center.name;
  setNotice(refreshStatus, `Fetching aircraft within ${requestedRadius} km of ${area}…`);
  try {
    const response = await fetch(`/api/aircraft?${params}`, {
      cache: 'no-store', signal: controller.signal,
    });
    if (!response.headers.get('content-type')?.includes('application/json')) {
      throw new Error('Start the local server with python3 server.py to refresh live aircraft.');
    }
    const payload = await response.json();
    if (response.status === 400 && cityId === 'device') {
      throw new Error('Restart the local server with python3 server.py to refresh around the selected coordinates.');
    }
    if (!response.ok) throw new Error(payload.error || 'Couldn’t load live aircraft.');
    const capturedAt = new Date(payload.snapshotAt);
    if (!Array.isArray(payload.aircraft) || Number.isNaN(capturedAt.valueOf()) || !liveAircraftSources.includes(payload.source)) {
      throw new Error('The local server returned an unreadable aircraft snapshot.');
    }
    if (currentRequest !== controller) return;
    if (payload.city !== cityId || payload.radiusKm !== requestedRadius) {
      throw new Error('Restart the local server with python3 server.py to use the selected radius.');
    }
    if (payload.includeGround !== true) {
      throw new Error('Restart the local server with python3 server.py to use the ground aircraft filter.');
    }
    if (searchedArea) {
      applyLocation(searchedArea, searchedArea.mapKey);
      if (!locationRequest) setNotice(locationStatus, '');
    } else if (!lastSnapshot) {
      resetMap();
    }
    lastSnapshot = {
      source: payload.source,
      capturedAt,
      updatedAt: new Date(),
      radiusKm: requestedRadius,
      aircraft: payload.aircraft,
      needsVerticalRateUpdate: payload.aircraft.length > 0
        && payload.aircraft.every((plane) => !Object.hasOwn(plane, 'verticalRateMps')),
    };
    refreshFailure = '';
    renderCurrentAircraft();
  } catch (error) {
    if (currentRequest !== controller) return;
    refreshFailure = error instanceof TypeError ? 'Couldn’t reach the local server.' : error.message;
  } finally {
    if (currentRequest === controller) {
      currentRequest = null;
      refreshButton.disabled = false;
      replayModeButton.disabled = false;
      updateRecordingControls();
      if (searchedArea) searchAreaButton.textContent = 'Search this area';
      updateMapSearchControls();
      updateLiveStatus();
      updateRefreshNotice();
    }
  }
}

function showDemo() {
  setMapPicking(false);
  currentRequest?.abort();
  currentRequest = null;
  lastSnapshot = null;
  refreshFailure = '';
  resetMap();
  searchAreaButton.textContent = 'Search this area';
  updateMapSearchControls();
  renderCurrentAircraft();
  updateLiveStatus();
  updateRefreshNotice();
  refreshButton.disabled = !liveAircraftEnabled;
  replayModeButton.disabled = false;
}

function applyLocation(location, mapKey, useWorldMap = false) {
  if (selectedAirport && (location.lat !== activeLocation.lat || location.lon !== activeLocation.lon)) selectAirport('');
  activeLocation = location;
  observationClock = new Intl.DateTimeFormat('en-US', {
    timeZone: location.timeZone, hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  });
  activeMapKey = mapKey;
  if (location.areaLabel) {
    coordinateOption.textContent = location.name;
    citySelect.add(coordinateOption);
    citySelect.value = coordinateOption.value;
  } else {
    coordinateOption.remove();
    citySelect.value = mapKey;
  }
  longitudeFactor = Math.max(0.055, Math.cos(location.lat * Math.PI / 180));
  updateRadiusOutline();
  const geography = useWorldMap ? undefined : cityMaps[mapKey];
  landPaths = geography ? geography.land.map((rings) => mapPath(rings, true)) : worldLandPaths();
  roadPath = mapPath(geography?.roads ?? [], false);
  mapSource.textContent = geography ? 'U.S. Census Bureau' : 'Natural Earth';
  mapSource.href = geography
    ? 'https://www.census.gov/geographies/mapping-files/time-series/geo.html'
    : 'https://www.naturalearthdata.com/';

  const mapName = location.mapName ?? location.name;
  const pageTitle = location.pageTitle ?? `${location.name} airspace`;
  const centerLabel = `Recenter on ${location.recenterName ?? location.areaLabel ?? mapName}`;
  document.title = `Planes Overhead | ${pageTitle}`;
  document.querySelector('#page-title').textContent = pageTitle;
  document.querySelector('#map-city').textContent = location.state ? `${mapName}, ${location.state}` : mapName;
  map.setAttribute('aria-label', location.areaLabel ? `Interactive map centered on ${location.areaLabel}` : `Interactive map of ${mapName}`);
  recenter.setAttribute('aria-label', centerLabel);
  recenter.title = centerLabel;
}

function showLocation(location, mapKey) {
  if (replayPreviousView) setReplayMode(null);
  locationRequest = null;
  locationButton.disabled = false;
  applyLocation(location, mapKey);
  if (replayTracks) replayTracks = buildReplayTracks();
  showDemo();
}

function showCity() {
  lastNamedCity = citySelect.value;
  setNotice(locationStatus, '');
  showLocation(cities[citySelect.value], citySelect.value);
}

async function copyMapView() {
  const city = Object.hasOwn(cities, citySelect.value) ? citySelect.value : lastNamedCity;
  const shareRadius = radiusKm;
  const url = new URL(offline ? 'http://127.0.0.1:8000/' : location.href);
  url.username = '';
  url.password = '';
  url.search = new URLSearchParams({ city, radiusKm: shareRadius });
  url.hash = '';
  const local = /^127(?:\.\d+){3}$/.test(url.hostname) || url.hostname.endsWith('.localhost')
    || ['localhost', '[::1]', '0.0.0.0'].includes(url.hostname);
  const note = local ? ' This preview link only works on this computer. Copy from the published site to share it.' : '';
  mapShareFallback.hidden = true;
  try {
    await navigator.clipboard.writeText(url.href);
    setNotice(mapShareStatus, `Copied a map link for ${cities[city].name} and a ${shareRadius} km radius.${note}`);
  } catch {
    mapShareUrl.value = url.href;
    mapShareFallback.hidden = false;
    setNotice(mapShareStatus, `Copy the selected map link below.${note}`);
    mapShareUrl.focus();
    mapShareUrl.select();
  }
}

function coordinateLocation(mode, lat, longitude) {
  const lon = wrapLongitude(longitude);
  const mapKey = Object.keys(cities).find((key) => {
    const regional = cities[key];
    return Math.abs(regional.lat - lat) <= 0.35 && Math.abs(wrapLongitude(regional.lon - lon)) <= 0.55;
  });
  const places = mapKey ? cities[mapKey].places : worldMap.places
    .filter(([, placeLat, placeLon]) => Math.abs(placeLat - lat) <= 1 && Math.abs(wrapLongitude(placeLon - lon)) <= 2)
    .map(([name, lat, lon, rank]) => ({ name, lat, lon, kind: rank <= 4 ? 'city' : 'place' }));
  return { ...coordinateLocations[mode], lat, lon, places, mapKey };
}

function showCoordinateCenter(mode, lat, lon) {
  const location = coordinateLocation(mode, lat, lon);
  showLocation(location, location.mapKey);
}

function readCoordinate({ input, error, limit }) {
  const text = input.value.trim().replace('−', '-');
  const decimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;
  const value = decimal.test(text) ? Number(text) : NaN;
  const valid = Number.isFinite(value) && Math.abs(value) <= limit;
  input.setAttribute('aria-invalid', String(!valid));
  error.hidden = valid;
  return valid ? value : null;
}

function setCustomCenter(event) {
  event.preventDefault();
  const [lat, lon] = coordinateFields.map(readCoordinate);
  if (lat === null || lon === null) {
    coordinateFields[lat === null ? 0 : 1].input.focus();
    return;
  }

  showCoordinateCenter('custom', lat, lon);
  const latitude = formatCoordinate(activeLocation.lat, 'N', 'S');
  const longitude = formatCoordinate(activeLocation.lon, 'E', 'W');
  setNotice(locationStatus, `Custom center set to ${latitude}, ${longitude}.`);
  customCenter.open = false;
  customCenter.querySelector('summary').focus({ preventScroll: true });
}

function useMyLocation() {
  if (locationRequest) return;
  if (!window.isSecureContext || !navigator.geolocation) {
    setNotice(locationStatus, 'Location is unavailable in this browser tab. You can still choose a city.', true);
    return;
  }
  const request = {};
  locationRequest = request;
  locationButton.disabled = true;
  setNotice(locationStatus, 'Finding your location…');

  function finish() {
    if (locationRequest !== request) return false;
    locationRequest = null;
    locationButton.disabled = false;
    return true;
  }

  function onError({ code }) {
    if (!finish()) return;
    const messages = {
      1: 'Location access was declined. You can still choose a city.',
      3: 'Location lookup timed out. Try again or choose a city.',
    };
    setNotice(locationStatus, messages[code] ?? 'Couldn’t get your location. Try again or choose a city.', true);
  }

  try {
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (!finish()) return;
        showCoordinateCenter('device', coords.latitude, coords.longitude);
        setNotice(locationStatus, 'Map centered on your location.');
      },
      onError,
      { timeout: 10000 },
    );
  } catch {
    onError({ code: 2 });
  }
}

function arrangeAircraftPanel() {
  if (narrowLayout.matches) altitudeChart.before(flightDetails);
  else aircraftTableScroll.after(flightDetails);
}

narrowLayout.addEventListener('change', arrangeAircraftPanel);
arrangeAircraftPanel();
citySelect.addEventListener('change', showCity);
customCenterForm.addEventListener('submit', setCustomCenter);
for (const field of coordinateFields) {
  field.input.addEventListener('input', () => {
    if (field.input.getAttribute('aria-invalid') === 'true') readCoordinate(field);
  });
}
radiusSelect.addEventListener('change', changeRadius);
hideGround.addEventListener('change', renderCurrentAircraft);
speedOverlay.addEventListener('change', updateSpeedOverlay);
airportOverlay.addEventListener('change', updateAirportOverlay);
weatherAirport.addEventListener('change', () => selectAirport(weatherAirport.value, weatherAirport));
closeAirportButton.addEventListener('click', closeAirportDetails);
for (const example of speedLegend.querySelectorAll('[data-speed-knots]')) {
  example.style.width = `${Number(example.dataset.speedKnots) * arrowPixelsPerKnot}px`;
}
callsignSearch.addEventListener('input', renderCurrentAircraft);
for (const button of aircraftSortButtons) button.addEventListener('click', changeAircraftSort);
altitudeUnits.addEventListener('change', updateAltitudeUnits);
locationButton.addEventListener('click', useMyLocation);
refreshButton.addEventListener('click', () => refreshAircraft());
copyMapViewButton.addEventListener('click', copyMapView);
document.addEventListener('keydown', (event) => {
  if (pickingSpot && event.key === 'Escape') {
    event.preventDefault();
    setMapPicking(false);
    mapPickButton.focus();
    return;
  }
  if (event.key === 'Escape' && selectedAirport
      && [airportDetails, airportMarkerLayer, airportWeatherCard].some((region) => region.contains(event.target))) {
    event.preventDefault();
    closeAirportDetails();
    return;
  }
  closeFlightDetails(event);
});
replayModeButton.addEventListener('click', () => setReplayMode(replayTracks && !replayRecording ? null : 'demo'));
saveDemoReplayButton.addEventListener('click', saveDemoReplay);
importDemoReplayButton.addEventListener('click', () => demoReplayFileInput.click());
demoReplayFileInput.addEventListener('change', importDemoReplay);
startRecordingButton.addEventListener('click', startRecording);
stopRecordingButton.addEventListener('click', () => stopRecording(''));
replayRecordingButton.addEventListener('click', () => {
  if (!recording?.active && recording?.observations.length >= 2) setReplayMode(replayRecording ? null : 'recorded');
});
replayPlayback.addEventListener('click', toggleReplayPlayback);
replaySlider.addEventListener('input', () => {
  pauseReplay();
  seekReplay(replaySlider.valueAsNumber);
});
replaySlider.addEventListener('keydown', stepRecordedReplay);
replayAltitudeTime.addEventListener('keydown', stepRecordedReplay);
replayAltitudeTime.addEventListener('input', () => seekFromAltitudeChart(replayAltitudeTime.valueAsNumber));
replayAltitudeCanvas.addEventListener('click', (event) => {
  const { left, width } = replayAltitudeCanvas.getBoundingClientRect();
  const plotWidth = width - 2 * replayPlotInset;
  const progress = (event.clientX - left - replayPlotInset) / plotWidth;
  const second = Math.round(Math.max(0, Math.min(1, progress)) * replayDuration);
  seekFromAltitudeChart(second, 5 * replayDuration / plotWidth);
  if (narrowLayout.matches && selectedAircraft) map.scrollIntoView({ block: 'nearest' });
  else replayAltitudeTime.focus({ preventScroll: true });
});
new ResizeObserver(renderReplayAltitudeChart).observe(replayAltitudeCanvas);
searchAreaButton.addEventListener('click', () => {
  if (mapCenterChanged()) refreshAircraft(coordinateLocation('map', view.lat, view.lon));
});
mapPickButton.addEventListener('click', () => {
  setMapPicking(!pickingSpot);
  if (pickingSpot) map.focus();
});
demoButton.addEventListener('click', () => {
  showDemo();
  refreshButton.focus();
});
showCity();
updateSpeedOverlay();
updateAirportOverlay();
setInterval(updatePositionAges, 1000);
document.addEventListener('visibilitychange', updatePositionAges);

new ResizeObserver(() => {
  const ratio = window.devicePixelRatio || 1;
  view.width = map.clientWidth;
  view.height = map.clientHeight;
  canvas.width = Math.round(view.width * ratio);
  canvas.height = Math.round(view.height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  requestDraw();
}).observe(map);

zoomIn.addEventListener('click', () => changeZoom(1.3));
zoomOut.addEventListener('click', () => changeZoom(1 / 1.3));
recenter.addEventListener('click', resetMap);

panMap.addEventListener('click', () => {
  const enabled = map.classList.toggle('is-pannable');
  panMap.setAttribute('aria-pressed', String(enabled));
  mobileMapTip.textContent = enabled ? 'Drag to pan. Turn off Pan map to scroll here.' : 'Turn on Pan map to drag.';
});

function mapPointerEnabled() {
  return !narrowLayout.matches || map.classList.contains('is-pannable');
}

map.addEventListener('wheel', (event) => {
  if (!mapPointerEnabled() || event.ctrlKey || event.metaKey || !event.deltaY) return;
  event.preventDefault();
  const bounds = map.getBoundingClientRect();
  changeZoom(event.deltaY < 0 ? 1.12 : 1 / 1.12, event.clientX - bounds.left, event.clientY - bounds.top);
}, { passive: false });

map.addEventListener('pointerdown', (event) => {
  if (pickingSpot) {
    pickPress = event.isPrimary && event.button === 0
      ? { id: event.pointerId, x: event.clientX, y: event.clientY }
      : undefined;
    return;
  }
  if (!mapPointerEnabled() || !event.isPrimary || event.button !== 0 || event.target.closest('button')) return;
  showMarkerDetails = false;
  requestDraw();
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
  map.setPointerCapture(event.pointerId);
  map.classList.add('is-dragging');
});
map.addEventListener('pointermove', (event) => {
  if (pickingSpot && pickPress?.id === event.pointerId && Math.hypot(event.clientX - pickPress.x, event.clientY - pickPress.y) > 8) {
    pickPress = undefined;
  }
  if (drag?.id !== event.pointerId) return;
  panBy(event.clientX - drag.x, event.clientY - drag.y);
  drag.x = event.clientX;
  drag.y = event.clientY;
});
map.addEventListener('lostpointercapture', (event) => {
  if (drag?.id !== event.pointerId) return;
  drag = undefined;
  map.classList.remove('is-dragging');
});
map.addEventListener('pointercancel', (event) => {
  if (pickPress?.id === event.pointerId) pickPress = undefined;
});
map.addEventListener('click', (event) => {
  if (!pickingSpot) return;
  event.stopPropagation();
  const pressed = pickPress;
  pickPress = undefined;
  if (!pressed || !event.detail || Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) > 8) return;
  const bounds = map.getBoundingClientRect();
  pickMapSpot(event.clientX - bounds.left, event.clientY - bounds.top);
}, { capture: true });

map.addEventListener('keydown', (event) => {
  if (event.target !== map || event.ctrlKey || event.metaKey || event.altKey) return;
  if (pickingSpot && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    pickMapSpot(view.width / 2, view.height / 2);
    return;
  }
  const directions = { ArrowLeft: [50, 0], ArrowRight: [-50, 0], ArrowUp: [0, 50], ArrowDown: [0, -50] };
  if (Object.hasOwn(directions, event.key)) {
    panBy(...directions[event.key]);
  } else if (event.key === '+' || event.key === '=') {
    changeZoom(1.3);
  } else if (event.key === '-') {
    changeZoom(1 / 1.3);
  } else {
    return;
  }
  event.preventDefault();
});
