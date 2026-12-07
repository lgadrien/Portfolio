import React, { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import SectionHeading from "../SectionHeading";
import {
  FaGithub,
  FaCalendar,
  FaStar,
  FaCodeBranch,
  FaEye,
} from "react-icons/fa";

const RepoList = ({
  repos,
  allLanguages,
  selectedLanguage,
  onLanguageChange,
  totalRepos,
}) => {
  const { language, t } = useContext(LanguageContext);

  // Filtrage des repos
  const filteredRepos =
    selectedLanguage === "All"
      ? repos
      : repos.filter((repo) => repo.language === selectedLanguage);

  return (
    <div className="mb-8">
      <SectionHeading
        index="03"
        title={language === "fr" ? "Dépôts" : "Repositories"}
        subtitle={language === "fr" ? "tous mes projets publics" : "all my public projects"}
        className="mb-6"
      />
      <div className="flex flex-wrap gap-2 mb-6">
        {allLanguages.map((lang) => (
          <button
            key={lang}
            onClick={() => onLanguageChange(lang)}
            aria-pressed={selectedLanguage === lang}
            className={`font-mono max-md:min-h-11 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-200 ${
              selectedLanguage === lang
                ? "bg-light-accent text-light-bg dark:bg-dark-accent dark:text-dark-deep"
                : "border border-light-text/10 bg-light-bg text-light-text-secondary hover:text-light-text dark:border-dark-bg dark:bg-dark-surface dark:text-dark-text/60 dark:hover:text-dark-text"
            }`}
          >
            {lang === "All"
              ? `${language === "fr" ? "Tous" : "All"} (${totalRepos})`
              : lang}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...filteredRepos]
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-light-text/10 bg-light-bg hover:border-light-accent dark:border-dark-bg dark:bg-dark-surface dark:hover:border-dark-accent p-5 transition-colors group"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-mono text-base font-medium text-light-text dark:text-dark-text group-hover:text-light-accent dark:group-hover:text-dark-accent">
                  {repo.name}
                </h3>
                <FaGithub aria-hidden="true" className="shrink-0 text-lg text-light-text-secondary dark:text-dark-text/60" />
              </div>
              <p className="mb-4 text-sm line-clamp-2 text-light-text-secondary dark:text-dark-text/60">
                {repo.description ||
                  t?.stats?.noDescription ||
                  "Pas de description"}
              </p>

              {/* Additional repo info */}
              <div className="mb-3 flex items-center gap-2 text-xs">
                {repo.created_at && (
                  <span className="font-mono text-light-text-secondary dark:text-dark-text/50">
                    <FaCalendar className="inline mr-1" />
                    {new Date(repo.created_at).toLocaleDateString(
                      language === "fr" ? "fr-FR" : "en-US"
                    )}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-1">
                  <FaStar className="text-light-accent dark:text-dark-accent" />
                  <span className="font-mono text-light-text-secondary dark:text-dark-text/60">
                    {repo.stargazers_count}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <FaCodeBranch className="text-light-accent dark:text-dark-accent" />
                  <span className="font-mono text-light-text-secondary dark:text-dark-text/60">
                    {repo.forks_count}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <FaEye className="text-light-accent dark:text-dark-accent" />
                  <span className="font-mono text-light-text-secondary dark:text-dark-text/60">
                    {repo.watchers_count}
                  </span>
                </div>
                {repo.language && (
                  <span className="font-mono px-2 py-0.5 rounded text-xs bg-light-surface text-light-text-secondary dark:bg-dark-deep dark:text-dark-text/60">
                    {repo.language}
                  </span>
                )}
              </div>
            </a>
          ))}
      </div>
    </div>
  );
};

export default RepoList;
