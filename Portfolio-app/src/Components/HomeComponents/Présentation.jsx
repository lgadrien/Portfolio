import { useContext } from "react";
import { FaDownload } from "react-icons/fa";
import { LanguageContext } from "../../context/LanguageContext";
import { useScrollToSection } from "../../hooks/useScrollToSection";
import KpiStrip from "../KpiStrip";

const BIRTH_DATE = new Date("2005-03-07");

const calculateAge = (today = new Date()) => {
  let age = today.getFullYear() - BIRTH_DATE.getFullYear();
  const m = today.getMonth() - BIRTH_DATE.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < BIRTH_DATE.getDate())) age--;
  return age;
};

const POLEN_URL = "https://getpolen.vercel.app/";

const COPY = {
  fr: {
    label: "data analyst · full-stack · founder",
    title: ["Je transforme la donnée en ", "décisions", " et les idées en ", "produits", "."],
    whoami: (age) => `adrien_le_guen · ${age} ans · Paris`,
    comment: "# code · finance · entrepreneuriat",
    status: [
      "Alternance Data Analyst @ BNP Paribas · SWIFT IT",
      "MSc Business & Technology Manager @ Epitech Paris",
    ],
    founder: ["Fondateur de ", " — connecteurs MCP pour logiciels métier"],
    kpis: [
      ["2023→28", "Epitech Paris"],
      ["6 mois", "Stage data · BNP Paribas"],
      ["2026→28", "Alternance · SWIFT IT"],
      ["01", "Activité lancée · Polen"],
    ],
  },
  en: {
    label: "data analyst · full-stack · founder",
    title: ["I turn data into ", "decisions", " and ideas into ", "products", "."],
    whoami: (age) => `adrien_le_guen · ${age} y/o · Paris`,
    comment: "# code · finance · entrepreneurship",
    status: [
      "Data Analyst apprentice @ BNP Paribas · SWIFT IT",
      "MSc Business & Technology Manager @ Epitech Paris",
    ],
    founder: ["Founder of ", " — MCP connectors for business software"],
    kpis: [
      ["2023→28", "Epitech Paris"],
      ["6 months", "Data internship · BNP Paribas"],
      ["2026→28", "Apprenticeship · SWIFT IT"],
      ["01", "Venture launched · Polen"],
    ],
  },
};

const accent = "text-light-accent dark:text-dark-accent";
const muted = "text-light-text-secondary dark:text-dark-text/70";
const ghostBtn =
  "inline-flex items-center justify-center gap-2 rounded-md border px-2 sm:px-4 py-3 md:py-2.5 font-mono text-[13px] font-medium transition-colors duration-200 border-light-text/15 text-light-text hover:border-light-accent hover:text-light-accent dark:border-dark-bg dark:text-dark-text dark:hover:border-dark-accent dark:hover:text-dark-accent";

const Prompt = ({ children }) => (
  <div>
    <span className={accent}>$</span> {children}
  </div>
);

const Présentation = () => {
  const { t, language } = useContext(LanguageContext);
  const { scrollToSection } = useScrollToSection();
  const c = COPY[language] ?? COPY.fr;
  const [t1, em1, t2, em2, t3] = c.title;

  return (
    <div className="mx-auto max-w-6xl px-5 lg:px-10 motion-safe:animate-fade-up">
      <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-14 items-center pb-14">
        {/* Texte */}
        <div className="order-2 lg:order-1 flex flex-col">
          <p className={`font-mono text-xs uppercase tracking-[0.08em] ${accent}`}>
            {"// "}
            {c.label}
          </p>
          <h1 className="mt-4 mb-7 text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.04] tracking-[-0.035em] text-light-text dark:text-dark-text">
            <span className="sr-only">Adrien Le Guen — </span>
            {t1}
            <em className={`not-italic ${accent}`}>{em1}</em>
            {t2}
            <em className={`not-italic ${accent}`}>{em2}</em>
            {t3}
          </h1>

          {/* Bloc terminal */}
          <div className="max-lg:order-last max-lg:mt-6 overflow-hidden rounded-lg border font-mono text-[13px] leading-[1.75] border-light-text/10 bg-light-bg shadow-sm dark:border-dark-bg dark:bg-dark-surface dark:shadow-none">
            <div className="border-b px-4 py-1.5 text-[11px] border-light-text/10 text-light-text-secondary dark:border-dark-bg dark:text-dark-text/40">
              ~/adrien — zsh
            </div>
            <div className="px-4 py-3 text-light-text dark:text-dark-text overflow-x-auto">
              <Prompt>whoami</Prompt>
              <div className={muted}>{c.whoami(calculateAge())}</div>
              <div className="text-light-text-secondary/70 dark:text-dark-text/40">{c.comment}</div>
              <Prompt>cat status.txt</Prompt>
              {c.status.map((line) => (
                <div key={line} className={muted}>
                  ▸ {line}
                </div>
              ))}
              <div className={muted}>
                ▸ {c.founder[0]}
                <a
                  href={POLEN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${accent} font-medium underline decoration-1 underline-offset-4 decoration-transparent hover:decoration-current transition-colors`}
                >
                  Polen
                </a>
                {c.founder[1]}
              </div>
              <Prompt>
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-[15px] align-[-2px] bg-light-accent dark:bg-dark-accent animate-blink"
                />
              </Prompt>
            </div>
          </div>

          {/* Actions */}
          <div className="lg:mt-6 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-2.5">
            <a
              href="/CV_Adrien_Le_Guen.pdf"
              download="CV_Adrien_Le_Guen.pdf"
              className="col-span-3 inline-flex items-center justify-center gap-2 rounded-md px-4 py-3 md:py-2.5 font-mono text-[13px] font-medium transition-colors duration-200 bg-light-accent text-white hover:bg-light-hover dark:bg-dark-accent dark:text-dark-deep dark:hover:bg-dark-text"
            >
              <FaDownload size={12} aria-hidden="true" />
              {t.home.downloadCV}
            </a>
            <a
              href="https://github.com/lgadrien"
              target="_blank"
              rel="noopener noreferrer"
              className={ghostBtn}
            >
              github ↗
            </a>
            <a
              href="https://www.linkedin.com/in/adrien-le-guen/"
              target="_blank"
              rel="noopener noreferrer"
              className={ghostBtn}
            >
              linkedin ↗
            </a>
            <button onClick={() => scrollToSection("contact")} className={ghostBtn}>
              contact
            </button>
          </div>
        </div>

        {/* Photo encadrée */}
        <figure className="order-1 lg:order-2 relative mx-auto w-40 sm:w-60 lg:w-full lg:max-w-[340px] p-3.5">
          <img
            src="/img/PP.webp"
            width="512"
            height="512"
            alt={
              language === "fr"
                ? "Photo de profil d'Adrien Le Guen"
                : "Profile picture of Adrien Le Guen"
            }
            className="block w-full aspect-square object-cover rounded"
          />
          {[
            "top-0 left-0 border-t-2 border-l-2",
            "top-0 right-0 border-t-2 border-r-2",
            "bottom-8 left-0 border-b-2 border-l-2",
            "bottom-8 right-0 border-b-2 border-r-2",
          ].map((pos) => (
            <i
              key={pos}
              aria-hidden="true"
              className={`absolute w-5 h-5 border-light-accent dark:border-dark-accent ${pos}`}
            />
          ))}
          <figcaption className="mt-3 flex justify-between font-mono text-[11px] text-light-text-secondary dark:text-dark-text/40">
            <span>IMG_001.webp</span>
            <span>48.85°N 2.35°E</span>
          </figcaption>
        </figure>
      </div>

      {/* Chiffres clés */}
      <KpiStrip items={c.kpis} />
    </div>
  );
};

export default Présentation;
