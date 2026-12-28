import { useText } from "../locales/useText";
import styles from "./Footer.module.css";

function Footer() {
  const text = useText().site;

  return(
    <footer className={styles.footer}>
      {text.footer}
    </footer>
  )
}

export default Footer