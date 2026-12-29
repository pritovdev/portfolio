import { useState, useEffect } from "react";
import Map, { Source, Layer, Popup } from "react-map-gl/maplibre";
import { setWorkerUrl } from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import "maplibre-gl/dist/maplibre-gl.css";
import styles from "./Earthquakes.module.css";

setWorkerUrl(workerUrl);
const APIurl = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_week.geojson";
const mapSize = {
  width: "100%",
  height: 500
}
const view = {
  longitude: -74.08175,
  latitude: 4.60971,
  zoom: 1,
}

const depthSize = [
  { label: "Shallow (0-70km)", color: "#d6127e"},
  { label: "Intermediate (70-300km)", color: "#a8551b"},
  { label: "Deep (over 300km)", color: "#13242e"},
];

const earthquakeLayer = {
  id: "earthquakes",
  type: "circle",
  paint: {
    "circle-radius": ["interpolate", ["linear"], ["get", "mag"],
    2.5, 2.5,
    8, 20,
  ],
  "circle-color": ["step", ["get", "depth"],
  depthSize[0].color,
  70, depthSize[1].color,
  300, depthSize[2].color,
  ],
  "circle-opacity": 0.6,
  },
};



function addDepth(data) {
  const features = data.features.map((feature) => ({
    ...feature,
    properties: {
      ...feature.properties,
      depth: feature.geometry.coordinates[2]
    }
  }));
  return {...data, features };
}

function Earthquakes() {
  const [earthquakes, setEarthquakes] = useState(null);
  const [error, setError] = useState(false);
  const [selected, setSelected] = useState(null);

  function handleClick(event) {
    setSelected(event.features[0] ?? null);
  } 

  useEffect(() => {
    fetch(APIurl)
      .then((response) => {
        if(!response.ok) throw new Error("Request failed.");
        return response.json();
      })
      .then((data) => addDepth(data))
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
      <div className={styles.map}>
        <Map initialViewState={view} style={mapSize} mapStyle="https://tiles.openfreemap.org/styles/positron" interactiveLayerIds={["earthquakes"]} onClick={handleClick}>
          {earthquakes && (
            <Source id="earthquakes" type="geojson" data={earthquakes}>
              <Layer {...earthquakeLayer} />
            </Source>
          )}
          {selected && (
            <Popup 
            latitude={selected.geometry.coordinates[1]}
            longitude={selected.geometry.coordinates[0]}
            onClose={()=> setSelected(null)}
            closeOnClick={false}
            className={styles.popup}
            >
              <strong>Location: {selected.properties.place}</strong>
              <p>Magnitude: {selected.properties.mag}</p>
              <p>Depth (km): {Math.round(selected.properties.depth)}</p>
              <p>Date & time: {new Date(selected.properties.time).toLocaleString()}</p>
            </Popup>
          )}
        </Map>
      </div>
      <h2 className={styles.legendTitle}>Depth</h2>
      <ul className={styles.legend}>
        {depthSize.map((item)=> (
          <li key={item.label}>
            <span style={{ backgroundColor: item.color }} aria-hidden="true"></span>
            {item.label}
          </li>
        ))}
      </ul>
      <p>Larger circles mean stronger earthquakes.</p>
    </section>
  )
}

export default Earthquakes;