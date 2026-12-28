import { Link } from "react-router-dom";
import { useLocalPath } from "../locales/useText";
import styles from "./ButtonLink.module.css";

function ButtonLink({ to, secondary, children, href }) {
  const localPath = useLocalPath();
  const buttonClass = secondary ? `${styles.button} ${styles.secondary}` : styles.button;

  if (href) {
    return (
      <a className={buttonClass} href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    )
  }
  
  return (
    <Link className={buttonClass} to={localPath(to)}>{children}</Link>
  )
}

export default ButtonLink