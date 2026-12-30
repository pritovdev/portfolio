import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { setWorkerUrl } from "maplibre-gl";
import { useText, useLanguage, useLocalPath } from "../locales/useText";
import { useDarkMode } from "../components/useDarkMode";
import Map, { Source, Layer, Popup } from "react-map-gl/maplibre";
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

const lightColors = ["#d6127e",	"#a8551b",	"#13242e"];
const darkColors = ["#ff4fae",	"#d98a4e",	"#e6efe9"]

const getEarthquakeLayer = (colors) => ({
  id: "earthquakes",
  type: "circle",
  paint: {
    "circle-radius": ["interpolate", ["linear"], ["get", "mag"],
    2.5, 2.5,
    8, 20,
  ],
  "circle-color": ["step", ["get", "depth"],
  colors[0],
  70, colors[1],
  300, colors[2],
  ],
  "circle-opacity": 0.6,
  },
});

const lightUrl = "https://tiles.openfreemap.org/styles/positron";
const darkUrl = "https://tiles.openfreemap.org/styles/dark";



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
  const text = useText().earthquakes;
  const language = useLanguage();
  const isDark = useDarkMode();
  const colors = isDark ? darkColors : lightColors;
  const localPath = useLocalPath();
  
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

  let message = text.loading;
  if (error) message = text.error;
  else if (earthquakes) message = `${earthquakes.features.length} ${text.count}`


  return (
    <section className="page">
      <Link className={styles.back} to={localPath("/projects")}>
        <ArrowLeft size={18} aria-hidden="true" />
        {text.back}
      </Link>
      <h1>{text.title}</h1>
      <p>{message}</p>
      <div className={styles.map}>
        <Map initialViewState={view} style={mapSize} mapStyle={isDark ? darkUrl : lightUrl} interactiveLayerIds={["earthquakes"]} onClick={handleClick}>
          {earthquakes && (
            <Source id="earthquakes" type="geojson" data={earthquakes}>
              <Layer {...getEarthquakeLayer(colors)} />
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
              <strong>{text.place}: {selected.properties.place}</strong>
              <p>{text.magnitude}: {selected.properties.mag}</p>
              <p>{text.depth} (km): {Math.round(selected.properties.depth)}</p>
              <p>{text.date}: {new Date(selected.properties.time).toLocaleString(language)}</p>
            </Popup>
          )}
        </Map>
      </div>
      <h2 className={styles.legendTitle}>{text.depth}</h2>
      <ul className={styles.legend}>
        {colors.map((color, index)=> (
          <li key={color}>
            <span style={{ backgroundColor: color }} aria-hidden="true"></span>
            {text.depthClasses[index]}
          </li>
        ))}
      </ul>
      <p>{text.sizeNote}</p>
    </section>
  )
}

export default Earthquakes;