import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import SectionHeading from "../SectionHeading";

// Parcours façon `git log` : le plus récent en haut. Les hashs sont décoratifs.
const COMMITS = [
  {
    hash: "8b5cf62",
    head: true,
    date: ["Mars 2026 — Décembre 2028", "March 2026 — December 2028"],
    title: [
      "Alternance Data Analyst — SWIFT IT · BNP Paribas",
      "Data Analyst apprenticeship — SWIFT IT · BNP Paribas",
    ],
    description: [
      "Alternance en tant que Data Analyst chez SWIFT IT dans le cadre de ma formation à Epitech : analyse de données, développement de solutions data et mise en pratique de mes compétences.",
      "Apprenticeship as a Data Analyst at SWIFT IT as part of my Epitech training: data analysis, building data solutions and putting my skills into practice.",
    ],
    tags: [
      ["Data Analyst", "SWIFT IT", "Alternance"],
      ["Data Analyst", "SWIFT IT", "Apprenticeship"],
    ],
  },
  {
    hash: "7c3aed1",
    date: ["Janvier 2025 — Juillet 2025", "January 2025 — July 2025"],
    title: ["Stage Data Analyst — BNP Paribas", "Data Analyst internship — BNP Paribas"],
    description: [
      "Stage de 6 mois au sein de l'équipe SWIFT : analyse et traitement de données financières, création de tableaux de bord et reporting.",
      "6-month internship within the SWIFT team: financial data analysis and processing, dashboard creation and reporting.",
    ],
    tags: [
      ["Data Analysis", "SWIFT", "Finance"],
      ["Data Analysis", "SWIFT", "Finance"],
    ],
  },
  {
    hash: "2b2d310",
    date: ["Septembre 2023 — Présent", "September 2023 — Present"],
    title: ["Étudiant à Epitech Paris", "Student at Epitech Paris"],
    description: [
      "Formation en développement informatique avec une spécialisation en développement web full-stack et data analyse, puis MSc Business & Technology Manager (promo 2028).",
      "Computer science training specialising in full-stack web development and data analysis, then an MSc Business & Technology Manager (class of 2028).",
    ],
    tags: [
      ["Epitech", "Full-Stack", "Data"],
      ["Epitech", "Full-Stack", "Data"],
    ],
  },
];

const Timeline = () => {
  const { t, language } = useContext(LanguageContext);
  const i = language === "en" ? 1 : 0;

  return (
    <div className="mx-auto max-w-6xl px-5 lg:px-10">
      <SectionHeading index="03" title={t.nav.timeline} subtitle={t.timeline.subtitle} />

      <p className="mb-6 font-mono text-sm text-light-text dark:text-dark-text">
        <span className="text-light-accent dark:text-dark-accent">$</span> git log --career
      </p>

      <ol className="relative border-l ml-[5px] border-light-text/15 dark:border-dark-bg">
        {COMMITS.map((c) => (
          <li key={c.hash} className="relative pl-7 pb-10 last:pb-0">
            <span
              aria-hidden="true"
              className={`absolute -left-[6px] top-1 w-[11px] h-[11px] rounded-full border-2 border-light-accent dark:border-dark-accent ${
                c.head ? "bg-light-accent dark:bg-dark-accent" : "bg-light-surface dark:bg-dark-deep"
              }`}
            />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
              <span className="text-light-accent dark:text-dark-accent">commit {c.hash}</span>
              {c.head && (
                <span className="rounded border px-1.5 py-0.5 border-light-accent/40 text-light-accent dark:border-dark-accent/40 dark:text-dark-accent">
                  HEAD → main
                </span>
              )}
              <span className="text-light-text-secondary dark:text-dark-text/50">
                {c.date[i]}
              </span>
            </div>
            <h3 className="mt-2 text-xl lg:text-2xl font-semibold tracking-[-0.02em] text-light-text dark:text-dark-text">
              {c.title[i]}
            </h3>
            <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-light-text-secondary dark:text-dark-text/65">
              {c.description[i]}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
              {c.tags[i].map((tag) => (
                <li
                  key={tag}
                  className="rounded border px-2 py-1 border-light-text/10 bg-light-bg text-light-text-secondary dark:border-dark-bg dark:bg-dark-surface dark:text-dark-text/60"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Timeline;
