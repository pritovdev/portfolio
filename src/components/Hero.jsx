import HeroMap from "./HeroMap";
import styles from "./Hero.module.css";
import ButtonLink from "./ButtonLink";

function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.map}>
        <HeroMap />
      </div>
      <div className={styles.panel}>
        <h1>Sebastián Prieto Tovar</h1>
        <p className={styles.role}>GIS Analyst · Database Developer · Civil Engineer</p>
        <p>I turn spatial data into decisions for pipeline integrity, hazard modeling and asset management, using ArcGIS, Python and well-built databases. Based in Bogotá, Colombia.</p>
          <div className={styles.actions}>
            <ButtonLink to="/projects">Projects</ButtonLink>
            <ButtonLink to="/contact" secondary>Get in touch</ButtonLink>
          </div>
        <ul className={styles.legend}>
          <li>
            <span className={`${styles.line} ${styles.pipeline}`} aria-hidden="true"></span>
            Pipeline integrity and routing
          </li>
          <li>
            <span className={`${styles.line} ${styles.terrain}`} aria-hidden="true"></span>
            Terrain and hazard modeling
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