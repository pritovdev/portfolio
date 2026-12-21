import { Link } from "react-router-dom";
import HeroMap from "./HeroMap";
import styles from "./Hero.module.css";

function Hero() {
  return (
    <header className={styles.hero}>
      <HeroMap />
      <div className={styles.panel}>
        <h1 className={styles.role}>Sebastián Prieto Tovar</h1>
        <p className={styles.role}>GIS Analyst · Database Developer · Civil Engineer</p>
        <p>I turn spatial data into decisions for pipeline integrity, hazard modelling and asset management, using ArcGIS, Python and well-built databases. Based in Bogotá, Colombia.</p>
        <div className={styles.actions}>
          <Link className={styles.button} to="/projects">Projects</Link>
          <Link className={`${styles.button} ${styles.secondary}`} to="/contact">Get in touch</Link>
        </div>
        <ul className={styles.legend}>
          <li>
            <span className={`${styles.line} ${styles.pipeline}`} aria-hidden="true"></span>
            Pipeline integrity and routing
          </li>
          <li>
            <span className={`${styles.line} ${styles.terrain}`} aria-hidden="true"></span>
            Terrain and hazard modelling
          </li>
          <li>
            <span className={`${styles.line} ${styles.dispersion}`} aria-hidden="true"></span>
            Gas dispersion zones
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Hero