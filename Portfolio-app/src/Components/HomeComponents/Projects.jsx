import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import SectionHeading from "../SectionHeading";

// [repo GitHub, description FR, description EN, technos, démo]
const PROJECTS = [
  [
    "MyFinances",
    "Suivi de portefeuille PEA : tableau de bord, import CSV des transactions, watchlist et indicateurs techniques (RSI, MACD, Bollinger), avec un relevé quotidien automatisé.",
    "PEA portfolio tracker: dashboard, CSV transaction import, watchlist and technical indicators (RSI, MACD, Bollinger), with an automated daily snapshot.",
    ["Next.js", "TypeScript", "Supabase", "Tailwind"],
    "https://my-finances-adrienlg.vercel.app",
  ],
  [
    "data-pipeline",
    "Pipeline de machine learning conteneurisé : préparation des données, modèle RandomForest servi par une API Flask, stockage PostgreSQL et front Nginx, orchestrés par Docker Compose.",
    "Containerised ML pipeline: data prep, a RandomForest model served by a Flask API, PostgreSQL storage and an Nginx front end, orchestrated with Docker Compose.",
    ["Python", "scikit-learn", "Flask", "Docker"],
  ],
  [
    "F1-Predictor",
    "Script Python qui prédit le vainqueur du prochain Grand Prix de Formule 1.",
    "Python script that predicts the winner of the next Formula 1 Grand Prix.",
    ["Python"],
  ],
  [
    "BlockLucky",
    "Loterie décentralisée sur Ethereum : smart contract Solidity pour la vente de billets et le tirage du gagnant, avec une interface React reliée par Ethers.js.",
    "Decentralised lottery on Ethereum: a Solidity smart contract for ticket sales and the winner draw, with a React front end wired through Ethers.js.",
    ["Solidity", "React", "Ethers.js", "Hardhat"],
  ],
];

const linkClass =
  "h-11 md:h-9 px-3 inline-flex flex-1 md:flex-none items-center justify-center gap-1.5 rounded-md border font-mono text-xs transition-colors duration-200 border-light-text/10 text-light-text hover:border-light-accent hover:text-light-accent dark:border-dark-bg dark:text-dark-text/85 dark:hover:border-dark-accent dark:hover:text-dark-accent";

const Projects = () => {
  const { t, language } = useContext(LanguageContext);

  return (
    <div className="mx-auto max-w-6xl px-5 lg:px-10">
      <SectionHeading index="02" title={t.nav.projects} subtitle={t.projects.subtitle} />

      <ul className="grid gap-4 md:grid-cols-2">
        {PROJECTS.map(([repo, fr, en, techs, demo]) => (
          <li
            key={repo}
            className="flex flex-col rounded-md border p-5 border-light-text/10 bg-light-bg dark:border-dark-bg dark:bg-dark-surface"
          >
            <p className="font-mono text-xs text-light-text-secondary dark:text-dark-text/50">
              <span className="text-light-accent dark:text-dark-accent">~/</span>
              {repo.toLowerCase()}
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-light-text dark:text-dark-text">
              {repo}
            </h3>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed text-light-text-secondary dark:text-dark-text/70">
              {language === "fr" ? fr : en}
            </p>
            <p className="mt-4 font-mono text-xs text-light-text-secondary dark:text-dark-text/50">
              {techs.join(" · ")}
            </p>
            <div className="mt-4 flex gap-2">
              {demo && (
                <a
                  href={demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${repo} : ${t.projects.demo}`}
                  className={linkClass}
                >
                  {t.projects.demo} <span aria-hidden="true">↗</span>
                </a>
              )}
              <a
                href={`https://github.com/lgadrien/${repo}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${repo} : code`}
                className={linkClass}
              >
                code <span aria-hidden="true">↗</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Projects;
