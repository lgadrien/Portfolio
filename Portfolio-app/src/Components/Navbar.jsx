import { useContext } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaSun, FaMoon, FaCode, FaFolderOpen, FaStream, FaEnvelope, FaChartBar } from "react-icons/fa";
import { ThemeContext } from "../context/ThemeContext";
import { LanguageContext } from "../context/LanguageContext";
import { useScrollToSection } from "../hooks/useScrollToSection";

const TICKER = {
  fr: [
    ["▲", "Epitech Paris · promo 2028"],
    ["●", "BNP Paribas · SWIFT IT · en poste"],
    ["▲", "Polen · agence web & data"],
    ["", "Python"],
    ["", "SQL"],
    ["", "Power BI"],
    ["", "React"],
    ["", "Node.js"],
    ["", "Docker"],
  ],
  en: [
    ["▲", "Epitech Paris · class of 2028"],
    ["●", "BNP Paribas · SWIFT IT · on the job"],
    ["▲", "Polen · web & data agency"],
    ["", "Python"],
    ["", "SQL"],
    ["", "Power BI"],
    ["", "React"],
    ["", "Node.js"],
    ["", "Docker"],
  ],
};

const SECTIONS = ["techskills", "projects", "timeline", "contact"];
const TABS = [
  ["techskills", FaCode],
  ["projects", FaFolderOpen],
  ["timeline", FaStream],
  ["contact", FaEnvelope],
];

const linkClass =
  "px-2 lg:px-3 py-2 rounded-md font-mono text-[13px] transition-colors duration-200 text-light-text-secondary hover:text-light-accent hover:bg-light-accent/10 dark:text-dark-text/60 dark:hover:text-dark-text dark:hover:bg-dark-surface";

const iconBtnClass =
  "h-11 min-w-11 md:h-9 md:min-w-9 px-2 grid place-items-center rounded-md border transition-colors duration-200 border-light-text/10 text-light-text hover:border-light-accent hover:text-light-accent dark:border-dark-bg dark:text-dark-text dark:hover:border-dark-accent dark:hover:text-dark-accent";

const tabClass = (active) =>
  `flex-1 min-w-0 h-14 flex flex-col items-center justify-center gap-1 font-mono text-[10px] transition-colors ${
    active
      ? "text-light-accent dark:text-dark-accent"
      : "text-light-text-secondary hover:text-light-accent dark:text-dark-text/60 dark:hover:text-dark-text"
  }`;

const NavBar = () => {
  const { darkMode, toggleDarkMode } = useContext(ThemeContext);
  const { language, toggleLanguage, t } = useContext(LanguageContext);
  const navigate = useNavigate();
  const location = useLocation();
  const { scrollToSection } = useScrollToSection();
  const handleNavigation = (sectionId) => {
    if (location.pathname === "/") {
      scrollToSection(sectionId);
    } else {
      navigate("/", { state: { targetId: sectionId } });
    }
  };

  const label = (section) =>
    `./${(section === "techskills" ? t.nav.skills : t.nav[section]).toLowerCase()}`;

  const ticker = TICKER[language] ?? TICKER.fr;

  return (
    <>
      <nav
        className="fixed w-full top-0 z-50 border-b border-light-text/10 bg-light-bg/80 backdrop-blur-md dark:border-dark-bg dark:bg-dark-deep/80"
        role="navigation"
        aria-label="Navigation principale"
      >
        {/* Bandeau défilant (décoratif, infos reprises plus bas) */}
        <div
          aria-hidden="true"
          className="hidden md:block overflow-hidden whitespace-nowrap border-b py-1.5 font-mono text-[11px] uppercase tracking-wide border-light-text/10 bg-light-surface text-light-text-secondary dark:border-dark-bg dark:bg-dark-surface dark:text-dark-text/60"
        >
          <div className="inline-block animate-marquee">
            {[...ticker, ...ticker].map(([mark, text], i) => (
              <span key={i} className="mx-5">
                {mark && (
                  <b className="mr-1.5 font-medium text-light-accent dark:text-dark-accent">
                    {mark}
                  </b>
                )}
                {text}
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-5 lg:px-10 h-14 flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavigation("présentation");
            }}
            className="py-3 font-mono text-sm font-medium text-light-text dark:text-dark-text"
            aria-label="Retour à l'accueil - Adrien Le Guen"
          >
            adrien@leguen
            <span className="text-light-accent dark:text-dark-accent">:~$</span>
          </Link>

          <div
            className="hidden md:flex items-center ml-auto"
            aria-label="Menu principal"
          >
            {SECTIONS.map((section) => (
              <button
                key={section}
                onClick={() => handleNavigation(section)}
                className={linkClass}
              >
                {label(section)}
              </button>
            ))}
            <Link to="/stats" className={linkClass}>
              ./stats
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleLanguage}
              className={`${iconBtnClass} font-mono text-xs`}
              aria-label={
                language === "fr" ? "Switch to English" : "Passer en français"
              }
            >
              {language === "fr" ? "FR" : "EN"}
            </button>
            <button
              onClick={toggleDarkMode}
              className={iconBtnClass}
              aria-label={
                darkMode ? "Activer le mode clair" : "Activer le mode sombre"
              }
            >
              {darkMode ? <FaSun size={15} /> : <FaMoon size={15} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile : barre d'onglets en bas, chaque section à 1 clic (hors du <nav> du haut, dont le flou piégerait un élément fixe) */}
      <nav
        aria-label={
          language === "fr" ? "Navigation mobile" : "Mobile navigation"
        }
        className="md:hidden fixed inset-x-0 bottom-0 z-50 flex border-t border-light-text/10 bg-light-bg/90 backdrop-blur-md dark:border-dark-bg dark:bg-dark-deep/90"
      >
        {TABS.map(([section, Icon]) => (
          <button
            key={section}
            onClick={() => handleNavigation(section)}
            className={tabClass(false)}
          >
            <Icon size={16} aria-hidden="true" />
            <span className="max-w-full truncate">{label(section).slice(2)}</span>
          </button>
        ))}
        <Link
          to="/stats"
          aria-current={location.pathname === "/stats" ? "page" : undefined}
          className={tabClass(location.pathname === "/stats")}
        >
          <FaChartBar size={16} aria-hidden="true" />
          stats
        </Link>
      </nav>
    </>
  );
};

export default NavBar;
