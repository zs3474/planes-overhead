# Planes Overhead

An interactive map of New York City with five fictional aircraft. The **Demo mode** badge identifies the sample data. The basemap and the aircraft data are bundled with the project, so the preview works offline.

## Open the preview

Double-click `index.html` in Finder, or run this command in Terminal from the project folder.

```sh
open index.html
```

1. Click **KITE508** on the map. Its altitude is **6,800 ft** and its direction is **140°**. The same values appear under **Flight details**.
2. Select another aircraft on the map or in the list. Watch the selection and details update together.
3. Drag the map to pan. Scroll over the map or use **+** and **−** to zoom. Click the crosshair button to return to the original New York view.
4. With the map focused, use the arrow keys to pan and **+** or **−** to zoom. Use **Tab** to reach a marker and **Enter** to select it.

Directions are measured clockwise from north. The aircraft positions, altitudes, and directions are fixed sample values. The demo aircraft records are in `app.js`.

The offline basemap uses simplified 2024 county boundaries and primary roads from the U.S. Census Bureau. [Cartographic boundary files](https://www.census.gov/geographies/mapping-files/2024/geo/carto-boundary-file.html) · [TIGER/Line primary roads](https://www2.census.gov/geo/tiger/TIGER2024/PRIMARYROADS/)
