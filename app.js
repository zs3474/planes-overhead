const newYork = { lat: 40.7128, lon: -74.006 };
const demoAircraft = [
  { id: 'demo-1', callsign: 'NOVA241', lat: 40.813, lon: -74.157, altitudeFeet: 12400, heading: 65 },
  { id: 'demo-2', callsign: 'KITE508', lat: 40.769, lon: -73.847, altitudeFeet: 6800, heading: 140 },
  { id: 'demo-3', callsign: 'WAVE316', lat: 40.601, lon: -74.175, altitudeFeet: 21500, heading: 308 },
  { id: 'demo-4', callsign: 'LUMA082', lat: 40.611, lon: -73.840, altitudeFeet: 3250, heading: 225 },
  { id: 'demo-5', callsign: 'ORBT620', lat: 40.873, lon: -73.953, altitudeFeet: 17400, heading: 12 },
];

const places = [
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
  { name: 'EWR', lat: 40.690, lon: -74.174, kind: 'airport' },
  { name: 'LGA', lat: 40.777, lon: -73.872, kind: 'airport' },
  { name: 'JFK', lat: 40.642, lon: -73.779, kind: 'airport' },
];

const map = document.querySelector('#map');
const canvas = document.querySelector('#basemap');
const ctx = canvas.getContext('2d');
const markerLayer = document.querySelector('#aircraft-markers');
const markerDetails = document.querySelector('#marker-details');
const aircraftList = document.querySelector('#aircraft-list');
const aircraftDetails = document.querySelector('#aircraft-details');
const coordinates = document.querySelector('#map-coordinates');
const scaleBar = document.querySelector('#scale');
const scaleLabel = document.querySelector('#scale-label');
const zoomIn = document.querySelector('#zoom-in');
const zoomOut = document.querySelector('#zoom-out');
const recenter = document.querySelector('#recenter');
const refreshButton = document.querySelector('#refresh');
const demoButton = document.querySelector('#use-demo');
const refreshStatus = document.querySelector('#refresh-status');
const number = new Intl.NumberFormat('en-US');
const snapshotTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York', month: 'short', day: 'numeric',
  hour: 'numeric', minute: '2-digit', second: '2-digit', timeZoneName: 'short',
});
const cardinalDirections = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
const longitudeFactor = Math.cos(newYork.lat * Math.PI / 180);
const milesPerLatitudeDegree = 69;
const minZoom = 0.75;
const maxZoom = 4;

const view = { ...newYork, zoom: 1, width: 0, height: 0 };
const offline = location.protocol === 'file:';
let aircraftInView = [];
let lastSnapshot = null;
let currentRequest = null;
let selectedAircraft;
let showMarkerDetails = false;
let drag;
let nextFrame = null;

function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="#${name}-icon"/></svg>`;
}

function travelDirection(track) {
  return cardinalDirections[Math.round(track / 45) % cardinalDirections.length];
}

function pixelsPerDegree() {
  return Math.min(view.width / 0.68, view.height / 0.44) * view.zoom;
}

function project(lat, lon) {
  const scale = pixelsPerDegree();
  return {
    x: view.width / 2 + (lon - view.lon) * scale * longitudeFactor,
    y: view.height / 2 - (lat - view.lat) * scale,
  };
}

function mapPath(lines, closed) {
  const path = new Path2D();
  for (const [[firstLon, firstLat], ...points] of lines) {
    path.moveTo((firstLon - newYork.lon) * longitudeFactor, newYork.lat - firstLat);
    for (const [lon, lat] of points) {
      path.lineTo((lon - newYork.lon) * longitudeFactor, newYork.lat - lat);
    }
    if (closed) path.closePath();
  }
  return path;
}

const landPaths = mapData.land.map((rings) => mapPath(rings, true));
const roadPath = mapPath(mapData.roads, false);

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

function drawRadar(center, scale) {
  const step = scale * 0.055;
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

  ctx.beginPath();
  for (const miles of [5, 10, 15]) {
    const radius = miles / milesPerLatitudeDegree * scale;
    ctx.moveTo(center.x + radius, center.y);
    ctx.arc(center.x, center.y, radius, 0, 2 * Math.PI);
  }
  ctx.setLineDash([4, 5]);
  ctx.strokeStyle = '#9be7d155';
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.beginPath();
  ctx.moveTo(center.x - 5, center.y);
  ctx.lineTo(center.x + 5, center.y);
  ctx.moveTo(center.x, center.y - 5);
  ctx.lineTo(center.x, center.y + 5);
  ctx.strokeStyle = '#9be7d191';
  ctx.stroke();
}

function drawPlaces(markerPoints) {
  const occupied = markerPoints.map(({ x, y }) => [x - 25, y - 22, x + 25, y + 43]);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const place of places) {
    const { x, y } = project(place.lat, place.lon);
    const { kind } = place;
    if (kind === 'airport') {
      ctx.fillStyle = '#96b9bb';
      ctx.fillRect(x - 2, y - 2, 4, 4);
    }
    ctx.font = {
      city: '600 13px system-ui', place: '12px system-ui',
      region: '600 12px system-ui', water: 'italic 12px system-ui',
      airport: '600 11px ui-monospace, monospace',
    }[kind];
    const label = kind === 'region' ? place.name.toUpperCase() : place.name;
    const labelY = kind === 'airport' ? y + 11 : y;
    const halfWidth = ctx.measureText(label).width / 2 + 4;
    const left = x - halfWidth;
    const right = x + halfWidth;
    const top = labelY - 9;
    const bottom = labelY + 9;
    if (left < 5 || right > view.width - 5 || top < 5 || bottom > view.height - 5) continue;
    const overlaps = occupied.some(([l, t, r, b]) => left < r && right > l && top < b && bottom > t);
    if (overlaps) continue;
    occupied.push([left, top, right, bottom]);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#182b36';
    ctx.strokeText(label, x, labelY);
    ctx.fillStyle = {
      city: '#d8e4e9', place: '#a8bfca', region: '#a1b6be', water: '#8faebc', airport: '#b3d5d3',
    }[kind];
    ctx.fillText(label, x, labelY);
  }
}

function formatCoordinate(value, positive, negative) {
  return `${Math.abs(value).toFixed(3)}° ${value < 0 ? negative : positive}`;
}

function drawMap() {
  nextFrame = null;
  if (!view.width || !view.height) return;
  const scale = pixelsPerDegree();
  const center = project(newYork.lat, newYork.lon);
  ctx.fillStyle = '#132936';
  ctx.fillRect(0, 0, view.width, view.height);
  drawGeography(scale, center);
  drawRadar(center, scale);

  const points = aircraftInView.map((aircraft) => project(aircraft.lat, aircraft.lon));
  points.forEach(({ x, y }, index) => {
    const button = markerLayer.children[index];
    button.style.left = `${x}px`;
    button.style.top = `${y}px`;
    button.hidden = x < 8 || x > view.width - 8 || y < 8 || y > view.height - 8;
  });
  drawPlaces(points);

  const selectedIndex = aircraftInView.indexOf(selectedAircraft);
  markerDetails.hidden = !showMarkerDetails || selectedIndex === -1 || markerLayer.children[selectedIndex].hidden;
  if (!markerDetails.hidden) {
    const { x, y } = points[selectedIndex];
    const left = Math.max(8, Math.min(x - markerDetails.offsetWidth / 2, view.width - markerDetails.offsetWidth - 8));
    const above = y - markerDetails.offsetHeight - 28;
    markerDetails.style.left = `${left}px`;
    markerDetails.style.top = `${above >= 8 ? above : y + 45}px`;
  }

  const scaleMiles = [1, 2, 5, 10, 20].findLast((miles) => miles * scale / milesPerLatitudeDegree <= 115) ?? 0.5;
  scaleBar.style.width = `${scaleMiles * scale / milesPerLatitudeDegree}px`;
  scaleLabel.textContent = `${scaleMiles} mi`;
  coordinates.textContent = `${formatCoordinate(view.lat, 'N', 'S')}  ${formatCoordinate(view.lon, 'E', 'W')}`;
  zoomIn.disabled = view.zoom >= maxZoom;
  zoomOut.disabled = view.zoom <= minZoom;
}

function requestDraw() {
  if (nextFrame === null) nextFrame = requestAnimationFrame(drawMap);
}

function moveCenter(lat, lon) {
  // Keep the view in the part of the region covered by the offline basemap.
  view.lat = Math.max(40.39, Math.min(41.07, lat));
  view.lon = Math.max(-74.59, Math.min(-73.42, lon));
  requestDraw();
}

function panBy(dx, dy) {
  const scale = pixelsPerDegree();
  moveCenter(view.lat + dy / scale, view.lon - dx / (scale * longitudeFactor));
}

function changeZoom(factor, x = view.width / 2, y = view.height / 2) {
  if (!view.width || !view.height) return;
  const before = pixelsPerDegree();
  view.zoom = Math.max(minZoom, Math.min(maxZoom, view.zoom * factor));
  const delta = 1 / before - 1 / pixelsPerDegree();
  moveCenter(view.lat - (y - view.height / 2) * delta, view.lon + (x - view.width / 2) * delta / longitudeFactor);
}

function altitudeText(aircraft) {
  return aircraft.altitudeFeet === null ? 'Unavailable' : `${number.format(aircraft.altitudeFeet)} ft`;
}

function updateSelection(aircraft) {
  selectedAircraft = aircraft;
  for (const button of document.querySelectorAll('[data-aircraft-id]')) {
    button.setAttribute('aria-pressed', String(button.dataset.aircraftId === aircraft?.id));
  }
  if (!aircraft) {
    aircraftDetails.innerHTML = '<p class="empty-details">No airborne aircraft with positions were reported in this area.</p>';
    markerDetails.replaceChildren();
    return;
  }
  const track = aircraft.heading;
  const trackText = track === null ? 'Unavailable' : `${number.format(track)}°`;
  const cardinal = track === null ? '' : travelDirection(track);
  aircraftDetails.innerHTML = `
    <p class="detail-callsign"></p>
    <dl class="metrics">
      <div><dt>${icon('altitude')}Altitude</dt><dd></dd></div>
      <div><dt>${icon('direction')}Track</dt><dd></dd></div>
    </dl>`;
  aircraftDetails.querySelector('.detail-callsign').textContent = aircraft.callsign;
  const [altitudeValue, trackValue] = aircraftDetails.querySelectorAll('dd');
  altitudeValue.textContent = altitudeText(aircraft);
  trackValue.textContent = trackText;
  if (cardinal) {
    const label = document.createElement('small');
    label.textContent = ` ${cardinal}`;
    trackValue.append(label);
  }
  markerDetails.innerHTML = '<strong></strong><span>Altitude <b></b></span><span>Track <b></b></span>';
  markerDetails.querySelector('strong').textContent = aircraft.callsign;
  const [popupAltitude, popupTrack] = markerDetails.querySelectorAll('b');
  popupAltitude.textContent = altitudeText(aircraft);
  popupTrack.textContent = trackText;
}

function selectAircraft(aircraft, revealOnMap = false) {
  showMarkerDetails = revealOnMap;
  if (selectedAircraft !== aircraft) updateSelection(aircraft);
  const { x, y } = project(aircraft.lat, aircraft.lon);
  if (view.width && (x < 42 || x > view.width - 48 || y < 42 || y > view.height - 60)) {
    moveCenter(aircraft.lat, aircraft.lon);
  }
  requestDraw();
}

function renderAircraft(aircraft, live) {
  const selectedId = selectedAircraft?.id;
  aircraftInView = aircraft;
  showMarkerDetails = false;
  markerLayer.replaceChildren();
  aircraftList.replaceChildren();
  markerLayer.classList.toggle('is-live', live);
  document.querySelector('#mode-badge').classList.toggle('is-live', live);
  document.querySelector('#mode-label').textContent = live ? 'Live data' : 'Demo mode';
  document.querySelector('#aircraft-title').textContent = live ? 'Nearby aircraft' : 'Demo aircraft';
  document.querySelector('#aircraft-count').textContent = `${aircraft.length} shown`;
  aircraftList.setAttribute('aria-label', live ? 'Nearby aircraft' : 'Fictional aircraft');

  for (const flight of aircraft) {
    const track = flight.heading;
    const glyph = icon(track === null ? 'center' : 'plane');
    const marker = document.createElement('button');
    marker.type = 'button';
    marker.className = 'map-marker';
    marker.dataset.aircraftId = flight.id;
    marker.setAttribute('aria-label', `${flight.callsign}, ${live ? 'live' : 'demo'} aircraft`);
    marker.style.setProperty('--track', `${track ?? 0}deg`);
    marker.innerHTML = `<span class="marker-disc">${glyph}</span><span class="marker-label" aria-hidden="true"></span>`;
    marker.querySelector('.marker-label').textContent = flight.callsign;
    marker.addEventListener('click', () => selectAircraft(flight, true));
    markerLayer.append(marker);

    const row = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'aircraft-row';
    button.dataset.aircraftId = flight.id;
    button.style.setProperty('--track', `${track ?? 0}deg`);
    button.innerHTML = `<span class="list-icon">${glyph}</span><span class="aircraft-name"></span><span class="aircraft-altitude"></span>`;
    button.querySelector('.aircraft-name').textContent = flight.callsign;
    button.querySelector('.aircraft-altitude').textContent = altitudeText(flight);
    button.addEventListener('click', () => selectAircraft(flight));
    row.append(button);
    aircraftList.append(row);
  }
  updateSelection(aircraft.find((flight) => flight.id === selectedId) ?? aircraft[0]);
  requestDraw();
}

function setStatus(message, error = false) {
  refreshStatus.textContent = message;
  refreshStatus.classList.toggle('is-error', error);
}

function resetMap() {
  showMarkerDetails = false;
  view.zoom = 1;
  moveCenter(newYork.lat, newYork.lon);
}

async function refreshAircraft() {
  if (currentRequest || offline) return;
  const controller = new AbortController();
  currentRequest = controller;
  refreshButton.disabled = true;
  demoButton.hidden = false;
  setStatus('Fetching aircraft from OpenSky Network…');
  try {
    const response = await fetch('/api/aircraft', { cache: 'no-store', signal: controller.signal });
    if (!response.headers.get('content-type')?.includes('application/json')) {
      throw new Error('Start the local server with python3 server.py to refresh live aircraft.');
    }
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || 'Couldn’t load aircraft from OpenSky.');
    const capturedAt = new Date(payload.snapshotAt);
    if (!Array.isArray(payload.aircraft) || Number.isNaN(capturedAt.valueOf()) || payload.source !== 'OpenSky Network') {
      throw new Error('The local server returned an unreadable aircraft snapshot.');
    }
    if (currentRequest !== controller) return;
    if (!lastSnapshot) resetMap();
    lastSnapshot = capturedAt;
    renderAircraft(payload.aircraft, true);
    setStatus(`OpenSky Network snapshot · ${snapshotTime.format(capturedAt)}`);
  } catch (error) {
    if (currentRequest !== controller) return;
    const message = error instanceof TypeError ? 'Couldn’t reach the local server.' : error.message;
    const previous = lastSnapshot ? `Showing the snapshot from ${snapshotTime.format(lastSnapshot)}.` : 'Still in Demo mode.';
    setStatus(`${message} ${previous}`, true);
  } finally {
    if (currentRequest === controller) {
      currentRequest = null;
      refreshButton.disabled = false;
      demoButton.hidden = !lastSnapshot;
    }
  }
}

refreshButton.addEventListener('click', refreshAircraft);
demoButton.addEventListener('click', () => {
  currentRequest?.abort();
  currentRequest = null;
  lastSnapshot = null;
  resetMap();
  renderAircraft(demoAircraft, false);
  setStatus('');
  refreshButton.disabled = false;
  refreshButton.focus();
  demoButton.hidden = true;
});
renderAircraft(demoAircraft, false);
refreshButton.disabled = offline;
if (offline) setStatus('Start the local server to refresh live aircraft.');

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

map.addEventListener('wheel', (event) => {
  if (event.ctrlKey || event.metaKey || !event.deltaY) return;
  event.preventDefault();
  const bounds = map.getBoundingClientRect();
  changeZoom(event.deltaY < 0 ? 1.12 : 1 / 1.12, event.clientX - bounds.left, event.clientY - bounds.top);
}, { passive: false });

map.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.button !== 0 || event.target.closest('button')) return;
  showMarkerDetails = false;
  requestDraw();
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
  map.setPointerCapture(event.pointerId);
  map.classList.add('is-dragging');
});
map.addEventListener('pointermove', (event) => {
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

map.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && showMarkerDetails) {
    showMarkerDetails = false;
    requestDraw();
    return;
  }
  if (event.target !== map || event.ctrlKey || event.metaKey || event.altKey) return;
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
