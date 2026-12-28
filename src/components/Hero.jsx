import HeroMap from "./HeroMap";
import styles from "./Hero.module.css";
import ButtonLink from "./ButtonLink";
import { useText } from "../locales/useText";

function Hero() {
  const text = useText().home;

  return (
    <header className={styles.hero}>
      <div className={styles.map}>
        <HeroMap />
      </div>
      <div className={styles.panel}>
        <h1>Sebastián Prieto Tovar</h1>
        <p className={styles.role}>{text.role}</p>
        <p>{text.summary}</p>
          <div className={styles.actions}>
            <ButtonLink to="/projects">{text.projectsButton}</ButtonLink>
            <ButtonLink to="/contact" secondary>{text.contactButton}</ButtonLink>
          </div>
        <ul className={styles.legend}>
          <li>
            <span className={`${styles.line} ${styles.pipeline}`} aria-hidden="true"></span>
            {text.pipeline}
          </li>
          <li>
            <span className={`${styles.line} ${styles.terrain}`} aria-hidden="true"></span>
            {text.terrain}
          </li>
          <li>
            <span className={`${styles.line} ${styles.dispersion}`} aria-hidden="true"></span>
            {text.dispersion}
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Hero