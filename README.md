# Planes Overhead

[Open the public website](https://planes-overhead-0uex.onrender.com/). It starts in Demo mode. Click **Refresh** to load live aircraft.

Planes Overhead is an interactive map for exploring nearby aircraft. Center it on Boston, New York, Chicago, your location, or a point you choose. Explore fictional flights in Demo mode or fetch a live snapshot from adsb.lol on the hosted site and OpenSky Network by default when running locally. The map, airport locations, and fictional flights are bundled with the project.

## Run locally

You need **Python 3.9 or later** and a modern browser. The app uses the Python standard library, so there are no packages to install.

If you already have the project folder, open a terminal there. To get a fresh copy, clone the repository with a GitHub account that has access.

```sh
git clone https://github.com/zs3474/planes-overhead.git
cd planes-overhead
```

Start the server from the project folder and leave the terminal running.

```sh
python3 server.py
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) in your browser. A fresh visit starts in New York in **Demo mode**. Press **Control-C** in the terminal to stop the server. For an offline demo, open [index.html](index.html) directly in your browser. Live aircraft and airport weather require the server and internet access.

## Publish a classroom preview

The [Render Blueprint](render.yaml) runs the Python server on a free web service and keeps airport weather available. Connect the GitHub repository under **New → Blueprint**, deploy `main`, then copy the HTTPS URL shown for the service. After idle periods, the free instance may take about a minute to wake up. [Render Blueprint setup](https://render.com/docs/infrastructure-as-code) · [Render free web services](https://render.com/docs/free)

The public Blueprint uses `PLANES_OVERHEAD_AIRCRAFT_FEED=adsb.lol` to enable Live mode and recording without a sign-in or API key. The server requests nearby positions from adsb.lol using a rounded search center, then filters them to the selected radius. Live data is credited to adsb.lol under the Open Database License. The server briefly caches identical requests and honors the provider’s retry window when rate-limited. An optional `ADSB_LOL_API_KEY` can be set in the host’s environment settings. [adsb.lol API](https://www.adsb.lol/docs/open-data/api) · [Open Database License (ODbL)](https://opendatacommons.org/licenses/odbl/1-0/)

## Demo and Live modes

| Feature | Demo mode | Live mode |
| --- | --- | --- |
| Aircraft on the map | Fictional aircraft are generated around the selected center. | **Refresh** fetches a live snapshot for the selected area. The page identifies the data source. |
| Search and inspect | Search by callsign, sort the aircraft table, filter ground traffic, and select markers for flight details. | The same controls work on the loaded snapshot. Aircraft with a reported position time show its age. |
| Replay | **Replay demo** plays ten minutes of fictional flights. Save a demo replay as JSON and reopen it with **Import demo replay**. | Record one selected aircraft and replay its observed positions. The recording stays in the current browser tab. |
| Airports and weather | The airport overlay works offline. Airport weather is available when connected to the server and internet. | The same airport overlay and weather reports are available. Weather uses a separate data source. |

Click **Use demo** to leave the live snapshot. Choosing a new center also returns to fictional aircraft until a live search succeeds.

## Use the map

1. Choose **Location** and a **Radius** of 25, 50, or 100 km. For a custom center, enter decimal latitude and longitude under **Custom coordinates**, allow access through **Use my location**, or select **Pick a spot on the map**. Picking a spot also requests live aircraft when the server is available.
2. Click **Refresh** to load aircraft around the chosen center. After panning, **Search this area** requests aircraft around the map’s current center. If you widen the radius in Live mode, refresh to load the larger area.
3. Select a marker or aircraft table row to inspect barometric altitude, true track, and vertical motion. Switch altitude units with **ft / m**. The sortable table also shows ground speed, distance, and observation time. **Hide ground aircraft** starts enabled. **Aircraft by altitude** summarizes the filtered list and counts missing altitudes separately.
4. Zoom in by selecting a numbered cluster. Enable **Speed and direction** to draw arrows for aircraft with reported speed and track. On a phone, turn on **Pan map** to drag the map. With the map focused, the arrow keys pan and **+** or **−** zoom. **Escape** closes flight details and returns focus to the control that opened them.

Enable **Airports** to see amber runway markers and short codes. Select an airport for its name, code, and coordinates. The amber circle shows the 10 km radius used to count nearby aircraft in the currently filtered data. **Airport Weather** shows wind, visibility, and observation time from the latest available METAR in the past two hours. [OurAirports data](https://ourairports.com/data/) · [Aviation Weather Center API](https://aviationweather.gov/data/api/)

**Copy map view** shares a named city and radius. A device, custom, or picked location falls back to the last named city so the link omits precise coordinates. To share with someone on another device, copy from the app’s public URL once it is hosted. Links copied from localhost open the recipient’s own machine.

## Replay aircraft

**Demo replay.** Select **Replay demo**, pick an aircraft, and press **Play** or drag the timeline. The map marker, track trail, and altitude chart follow the replay position. Click the altitude chart to seek. **Save this replay** downloads a JSON file with the timeline, selected aircraft, saved position in the timeline, and map settings. **Import demo replay** reopens it at the saved time. Imported files are read in the browser. A replay saved around a custom center includes its coordinates.

**Live replay.** In Live mode, choose a moving aircraft with a recent position and click **Start recording**. A position less than 30 seconds old can serve as the first observation. The app checks the live feed about every 30 seconds for up to ten minutes. After at least two distinct position timestamps are saved, click **Stop recording**, then **Replay recording**. The timeline shows the recorded time range and any coverage gaps. Live recordings are held in memory in the current tab, and starting a new recording replaces the previous one.

## OpenSky Network setup for local use

The browser requests aircraft from the app’s Python server. The server calls OpenSky’s `GET /states/all` endpoint with a geographic bounding box, then filters the positions to the selected radius. Recording requests the same endpoint by the aircraft’s ICAO24 address. The app uses reported positions, callsigns, barometric altitude, ground speed, true track, vertical rate, and ground status when available. [OpenSky REST API](https://openskynetwork.github.io/opensky-api/rest.html#all-state-vectors)

Check **Last successful update** for when the app received the data and the named snapshot for the source timestamp. Aircraft position times can be older than the snapshot. An amber dashed ring marks positions at least 30 seconds old. If a refresh fails after a successful one, the app keeps the last snapshot and labels it **Older live data**. If a provider rate-limits requests, the server honors the retry window and any recording with two or more observations remains replayable. [OpenSky API limits](https://openskynetwork.github.io/opensky-api/rest.html#api-credits)

The server tries anonymous access when neither credential variable is set. If you have an OpenSky API client, set **both** `OPENSKY_CLIENT_ID` and `OPENSKY_CLIENT_SECRET` in the environment of the server process. The server exchanges them for a bearer token and keeps the credentials and token out of the browser. Keep actual values out of source files, commits, and screenshots. [OpenSky authentication](https://openskynetwork.github.io/opensky-api/rest.html#authentication)

On macOS with the default `zsh` shell, run these prompts from the project folder before starting the server. The secret is entered without echoing it or placing it in shell history.

```zsh
read -r 'OPENSKY_CLIENT_ID?OpenSky client ID: '
read -rs 'OPENSKY_CLIENT_SECRET?OpenSky client secret: '
printf '\n'
export OPENSKY_CLIENT_ID OPENSKY_CLIENT_SECRET
python3 server.py
```

## Map data

The bundled basemaps use U.S. Census Bureau county boundaries and primary roads for the three cities and Natural Earth data elsewhere. [Census cartographic boundaries](https://www.census.gov/geographies/mapping-files/time-series/geo/cartographic-boundary.html) · [Census TIGER/Line primary roads](https://www2.census.gov/geo/tiger/TIGER2024/PRIMARYROADS/) · [Natural Earth](https://www.naturalearthdata.com/)
