import { createContext, useState, useEffect } from "react";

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

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      try {
        localStorage.setItem("darkMode", JSON.stringify(!prev));
      } catch {
        // pas de persistance possible : le choix vaut pour la session
      }
      return !prev;
    });
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
