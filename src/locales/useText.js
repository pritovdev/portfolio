import { useLocation } from "react-router-dom";
import en from "./en";
import es from "./es";
import fr from "./fr";

const languages = { en, es, fr };

export function useLanguage() {
  const { pathname } = useLocation();
  const first = pathname.split("/")[1];
  return first === "es" || first === "fr" ? first : "en";
};

export function useText() {
  return languages[useLanguage()];
};

export function useLocalPath() {
  const language = useLanguage();
  return (path) => {
    if (language === "en") return path;
    return path === "/" ? `/${language}` : `/${language}${path}` 
  }
}