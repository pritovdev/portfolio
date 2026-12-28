import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../locales/useText";
import styles from "./LanguageLinks.module.css";

const languages = [
  { code: "en", name: "English" },
  { code: "es", name: "Español" },
  { code: "fr", name: "Français" },
];

function LanguageLinks({ onClick }) {
  const { pathname } = useLocation();
  const current = useLanguage();

  // The address without the language: "/es/skills" becomes "/skills"
  const page = current === "en" ? pathname : pathname.slice(3);
  const rest = page === "/" ? "" : page;

  return (
    <div className={styles.languages}>
      {languages.map(({ code, name }) => (
        <Link
          key={code}
          className={code === current ? `${styles.link} ${styles.active}` : styles.link}
          to={code === "en" ? rest || "/" : `/${code}${rest}`}
          lang={code}
          aria-label={name}
          aria-current={code === current ? "true" : undefined}
          onClick={onClick}
        >
          {code.toUpperCase()}
        </Link>
      ))}
    </div>
  )
}

export default LanguageLinks