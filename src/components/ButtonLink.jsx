import { Link } from "react-router-dom";
import styles from "./ButtonLink.module.css";

function ButtonLink({ to, secondary, children }) {
  const buttonClass = secondary ? `${styles.button} ${styles.secondary}` : styles.button;

  return (
    <Link className={buttonClass} to={to}>{children}</Link>
  )
}

export default ButtonLink