import { useState, useEffect } from "react";
import Map from "react-map-gl/maplibre";
import { setWorkerUrl } from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import "maplibre-gl/dist/maplibre-gl.css";

setWorkerUrl(workerUrl);
const APIurl = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.geojson";
const styles = {
  width: "100%",
  height: 500
}
const view = {
  longitude: -74.08175,
  latitude: 4.60971,
  zoom: 4,
}

function Earthquakes() {
  const [earthquakes, setEarthquakes] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(APIurl)
      .then((response) => {
        if(!response.ok) throw new Error("Request failed.");
        return response.json();
      })
      .then((data) => setEarthquakes(data))
      .catch(() => setError(true));
  }, []);

  let message = "Loading data...";
  if (error) message = "The data could not be loaded.";
  else if (earthquakes) message = `There have been ${earthquakes.features.length} earthquakes with a 2.5+ magnitude in the last week`


  return (
    <section className="page">
      <h1>Earthquakes</h1>
      <p>{message}</p>
      <Map initialViewState={view} style={styles} mapStyle="https://tiles.openfreemap.org/styles/positron" />
    </section>
  )
}

export default Earthquakes;