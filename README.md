# Planes Overhead

An interactive map of Boston, New York, Chicago, or your current location with an offline demo and on-demand aircraft snapshots from OpenSky Network.

## Run the live preview

Open Terminal, change to the project folder, and run the server. It uses Python 3.9 or later and has no packages to install.

```sh
cd ~/Desktop/Codex/VibeCoding
python3 server.py
```

Leave Terminal running and open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) in your browser. The map starts in New York in **Demo mode**. If you already had the server running before an update, press **Control-C**, run `python3 server.py` again, and reload the page.

## Use your current location

Click **Use my location** and allow location access in your browser. The map centers on your position, and the next **Refresh** searches a rounded area around it. If you decline, you can use **Location** to pick Boston, New York, or Chicago and refresh as usual. Choosing a city also lets you leave the current-location view at any time.

Open **Custom coordinates** to enter decimal degrees and choose **Set center**. Latitude accepts −90 to 90 and longitude accepts −180 to 180. The next **Refresh** searches around the new center.

## Verify a live request

1. Pick a **Location** and a **Radius** of **25 km**, **50 km**, or **100 km**. The dashed boundary is centered on your chosen location. Click **Refresh** to fetch live aircraft within that distance. A successful request switches the badge to **Live data**. **Last successful update** shows when the map received the data, and **OpenSky Network snapshot** shows when the provider recorded it. Both use the selected city’s time zone or your browser’s time zone for **My location**. **0 shown** means the current filters found no aircraft with positions in the selected area.
2. Click a plane. Its icon points in the direction of travel. **Track** shows OpenSky’s true track in degrees clockwise from true north. Use **ft / m** next to **Flight details** to switch barometric altitude between feet and whole meters in the list, details, and popup. In Demo mode, **KITE508** reads **6,800 ft** or **2,073 m**. When OpenSky omits track, the map uses a crosshair and the detail says **Unavailable**.
3. To check the request itself, open your browser’s developer tools, select **Network**, then click **Refresh** again. `GET /api/aircraft?city=chicago&radiusKm=50&includeGround=1` is the request for 50 km around Chicago. Check for `200`, `city` set to `chicago`, `radiusKm` set to `50`, `source` set to `OpenSky Network`, and a `snapshotAt` timestamp in the response.
4. **Hide ground aircraft** starts checked. Uncheck it to include aircraft that OpenSky reports as **On ground**. The checkbox filters the current snapshot immediately. In Demo mode, unchecking it reveals the fictional aircraft **RAMP218**.
5. With **Hide ground aircraft** checked, New York’s demo counts are five, six, and seven for **25 km**, **50 km**, and **100 km**. Shrinking or widening a live radius filters the last snapshot immediately. If the new radius reaches beyond that snapshot, click **Refresh** to load the full area.
6. The aircraft table shows callsign, altitude, ground speed in knots, distance in kilometers, and the reported position time. It starts nearest first. Click any column heading to sort, then click again to reverse the order. Missing values stay at the end. Select a row to highlight that aircraft on the map.
7. **Aircraft by altitude** counts the same filtered aircraft as the list. The middle band includes 10,000 and 30,000 ft. Aircraft with unavailable altitude appear under **Missing altitude**.
8. **Vertical motion** comes from the aircraft’s reported vertical rate. Rates from −100 to +100 ft/min are **Approximately level**. Rates outside that range are **Climbing** or **Descending**. A missing rate appears as **Unknown**.
9. **Position updated** shows the age of each aircraft’s own OpenSky position in the list and flight details. It counts up without another refresh. On the live map, an amber dashed ring marks a position that is 30 seconds old or more. A missing position timestamp displays **Unknown**.

Type any part of a callsign in **Search by callsign** to filter the loaded live or demo aircraft. Matches appear on the map and in the list. Select a match to center the map on it, and clear the search to show all aircraft allowed by the current radius and ground filter.

If the page asks for an updated server, stop the running process with **Control-C**, run `python3 server.py` in the same Terminal window, then click **Refresh**. The restart loads support for OpenSky’s vertical-rate field.

If a refresh fails after live data loaded, the badge changes to **Older live data**. The map keeps the last successful snapshot and its timestamps until a refresh succeeds or you change locations or choose **Use demo**. If the first refresh fails, the page stays in Demo mode. You can also double-click `index.html` in Finder for an offline demo.

## Record and replay a live aircraft

1. Restart the local server with `python3 server.py`, reload the page, and click **Refresh**. Once the badge reads **Live data**, select a plane on the map or in the aircraft list.
2. Click **Start recording** and keep the tab open. If the selected aircraft’s map position is less than 30 seconds old, the app saves it as the first observation. Otherwise it checks OpenSky immediately. The app then checks about every 30 seconds for up to 10 minutes and counts each valid position timestamp once, even after the aircraft leaves the search radius. When you see at least **2 observations**, click **Stop recording** and **Replay recording**. If the count stays at 0 or 1, refresh and try a moving aircraft whose position was recently updated.
3. Compare the first and last observations by dragging the timeline or using **Home** and **End**. Click a dot on **Replay altitude** to jump to the same position on the map. Arrow keys on either control step between recorded observations. The chart and marker use the same timestamp, and the trail shortens as you go back.

**OpenSky replay** shows the time range from the first to the last saved observation. A missed poll or an interval over 45 seconds creates a coverage gap. The chart shades these intervals and the map leaves the position blank inside them. Missing altitude and track values stay blank. Recordings are held in the current tab, and starting a new recording replaces the previous one.

The local server uses the same OpenSky connection as **Refresh**. If OpenSky returns a rate limit, recording stops, the server honors the retry delay, and any recording with two or more valid observations remains playable. [OpenSky API credit limits](https://openskynetwork.github.io/opensky-api/rest.html#api-credits)

## Replay fictional flights

Select **Replay demo** to see 10 minutes of fictional flights around the selected location. Use **Play** and **Pause** to run the clock at 10× speed or drag **Replay time** to pause and jump to any second. Focus the slider and use the arrow keys to move one second at a time. Select a plane to see its altitude and track at that moment.

The selected plane’s trail runs from the start of replay to its highlighted marker at the current time. Scrub backward to shorten the trail. If the selected plane leaves the radius, its marker and trail return when you scrub to a time when it’s in range.

Click **Replay altitude** in **Flight details** to pause and jump to that time. The chart follows the selected aircraft and the **ft / m** setting. You can also tab to the chart and use the arrow keys to seek while keeping the chart in view.

Click **Save this replay** during a Demo replay to download a JSON file with the full timeline, selected aircraft, and playback position. Use **Import demo replay** to open that file later. Playback starts paused at the saved time, with the same aircraft observations, map center, radius, and altitude unit. The file stays on your device and includes the coordinates used to center the replay.

Select **Replay demo** again to return to Demo mode or your previous live snapshot. Select **Refresh** to request live aircraft. The replay also works offline.

## Optional OpenSky API client

Anonymous requests work without setup and have a smaller daily quota. To authenticate, sign in to OpenSky and create an API client from your account page. In the Mac’s default `zsh` Terminal, stop the running server and use these prompts to set credentials for the next server process.

```zsh
read -r 'OPENSKY_CLIENT_ID?OpenSky client ID: '
read -rs 'OPENSKY_CLIENT_SECRET?OpenSky client secret: '
printf '\n'
export OPENSKY_CLIENT_ID OPENSKY_CLIENT_SECRET
python3 server.py
```

The secret prompt hides what you type and keeps the secret out of shell history. The server exchanges these values for an OpenSky bearer token. The browser only receives aircraft fields and the snapshot timestamp. [OpenSky REST API documentation](https://openskynetwork.github.io/opensky-api/rest.html)

## Map controls and sources

Drag the map to pan, use **+** or **−** to zoom, and click the crosshair to recenter on the selected city. With the map focused, the arrow keys pan and **+** or **−** zoom. Use **Tab** to reach a marker and **Enter** to select it.

Nearby aircraft share a numbered marker when zoomed out. Select the number to zoom in on that group. The aircraft list still shows individual flights, and selecting one shows its own marker on the map.

Press **Escape** to close **Flight details** and return focus to the aircraft marker or list row that opened it.

**Copy map view** copies a link that opens this app with the selected city and radius. If you are using your location, custom coordinates, or a searched area, the link uses the last named city you selected. The link contains only the city and radius settings.

After you move the map center, click **Search this area** to fetch aircraft within the selected radius around that point. A successful search makes that area the center for the next **Refresh**. If the search fails, the map keeps the last successful snapshot and you can retry from the map.

Select **Pick a spot on the map**, then click or tap a point to move the search center there. The radius redraws and the app requests nearby aircraft once. With the map focused, you can pan with the arrow keys and press **Enter** to pick its center. Select **Cancel picking** or press **Escape** to exit without changing the search area.

Turn on **Speed and direction** below the map to draw arrows along each aircraft’s true track. Faster ground speeds produce proportionally longer arrows. The legend shows examples in knots. A stationary aircraft or one missing speed or track has no arrow. Restart the local server to load ground speed if it was running before this update.

Turn on **Airports** below the map to show amber runway markers for nearby large and medium airports. Short airport codes appear where they fit and disappear when the map gets crowded as you zoom out. The overlay starts off and works offline with the bundled public-domain airport data. [OurAirports data](https://ourairports.com/data/)

Select an airport marker or use the picker below the map. The selected airport lights up, and the details panel shows its name, code, and coordinates. The amber circle marks the 10 km area used to count nearby aircraft from the current map data and filters.

**Airport Weather** shows reported wind, prevailing visibility, and the observation time from the latest Aviation Weather Center METAR. It shows **Weather unavailable** if the station has no report from the last two hours. Weather requires internet access and the local server. [Aviation Weather Center Data API](https://aviationweather.gov/data/api/)

On a phone, swipe over the map to scroll the page or turn on **Pan map** to drag the map itself. The map buttons sit directly below it. Flight details appear above the aircraft list, and **View map** takes you back to the highlighted plane.

The regional basemaps use simplified 2024 county boundaries and primary roads from the U.S. Census Bureau. Locations outside these regions use Natural Earth’s world basemap. [Cartographic boundary files](https://www.census.gov/geographies/mapping-files/2024/geo/carto-boundary-file.html) · [TIGER/Line primary roads](https://www2.census.gov/geo/tiger/TIGER2024/PRIMARYROADS/) · [Natural Earth](https://www.naturalearthdata.com/)
