import { Link } from "react-router-dom";
import HeroMap from "./HeroMap";
import styles from "./Hero.module.css";

function Hero() {
  return (
    <header className={styles.hero}>
      <HeroMap />
      <div className={styles.panel}>
        <h1>Sebastián Prieto Tovar</h1>
        <p className={styles.role}>GIS Analyst · Database Developer · Civil Engineer</p>
        <p>I turn spatial data into decisions for pipeline integrity, hazard modelling and asset management, using ArcGIS, Python and well-built databases. Based in Bogotá, Colombia.</p>
        <div className={styles.actions}>
          <Link className={styles.button} to="/projects">Projects</Link>
          <Link className={`${styles.button} ${styles.secondary}`} to="/contact">Get in touch</Link>
        </div>
      </div>
    </header>
  )
}

export default Hero