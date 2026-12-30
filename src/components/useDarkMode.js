import { useEffect, useState } from "react";

const darkMode = window.matchMedia("(prefers-color-scheme: dark)");

export function useDarkMode() {
  const [isDark, setIsDark] = useState(darkMode.matches);

  useEffect(() => {
    const update = (event) => setIsDark(event.matches);
    darkMode.addEventListener("change", update);
    return () => darkMode.removeEventListener("change", update);
  }, []);

  return isDark;
}

