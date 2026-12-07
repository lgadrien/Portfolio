import { createContext, useState, useEffect } from "react";
import { flushSync } from "react-dom";

export const ThemeContext = createContext();

// Choix explicite du visiteur, sinon réglage clair/sombre du système.
// Même logique que le script inline de index.html (qui évite le flash au chargement).
const getInitialDarkMode = () => {
  try {
    const stored = localStorage.getItem("darkMode");
    if (stored !== null) return JSON.parse(stored);
  } catch {
    // localStorage indisponible (navigation privée stricte) : on suit le système
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(getInitialDarkMode);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // Toute la page bascule d'un bloc : sinon chaque élément (header fixe, fond, body)
  // suit sa propre durée de transition et le changement paraît décalé.
  const toggleDarkMode = () => {
    const next = !darkMode;
    try {
      localStorage.setItem("darkMode", JSON.stringify(next));
    } catch {
      // pas de persistance possible : le choix vaut pour la session
    }

    const root = document.documentElement;
    const apply = () => {
      root.classList.add("theme-switching");
      root.classList.toggle("dark", next);
      flushSync(() => setDarkMode(next));
    };
    const done = () => root.classList.remove("theme-switching");

    if (
      document.startViewTransition &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      // Fondu unique de la page entière (capture avant / après)
      document.startViewTransition(apply).finished.finally(done);
    } else {
      apply();
      void root.offsetHeight; // applique les nouvelles couleurs avant de réactiver les transitions
      done();
    }
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
