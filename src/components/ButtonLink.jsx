import { Link } from "react-router-dom";
import styles from "./ButtonLink.module.css";

function ButtonLink({ to, secondary, children, href }) {
  const buttonClass = secondary ? `${styles.button} ${styles.secondary}` : styles.button;

  if (href) {
    return (
      <a className={buttonClass} href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    )
  }
  
  return (
    <Link className={buttonClass} to={to}>{children}</Link>
  )
}

export default ButtonLink