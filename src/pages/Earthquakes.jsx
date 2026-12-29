import Map from "react-map-gl/maplibre";
import { setWorkerUrl } from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import "maplibre-gl/dist/maplibre-gl.css";

setWorkerUrl(workerUrl);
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

  return (
    <section className="page">
      <h1>Earthquakes</h1>
      <Map initialViewState={view} style={styles} mapStyle="https://tiles.openfreemap.org/styles/positron" />
    </section>
  )
}

export default Earthquakes;