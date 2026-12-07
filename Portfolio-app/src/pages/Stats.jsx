import { useState, useEffect, useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";
import { useGithubStats } from "../hooks/useGithubStats";
import LanguageChart from "../Components/Stats/LanguageChart";
import RepoList from "../Components/Stats/RepoList";
import MetricsGrid from "../Components/Stats/MetricsGrid";
import ContributionGraph from "../Components/Stats/ContributionGraph";
import AnimatedBackground from "../Components/AnimatedBackground";
import SectionHeading from "../Components/SectionHeading";
import KpiStrip from "../Components/KpiStrip";
import { FaGithub } from "react-icons/fa";

const USERNAME = "lgadrien";
const accent = "text-light-accent dark:text-dark-accent";
const muted = "text-light-text-secondary dark:text-dark-text/60";

// Coquille commune aux états chargement / erreur / contenu
const Shell = ({ children }) => (
  <div className="relative min-h-screen pt-20 md:pt-32 lg:pt-36 pb-16">
    <AnimatedBackground />
    <div className="relative z-10 mx-auto max-w-6xl px-5 lg:px-10">{children}</div>
  </div>
);

const Prompt = ({ children }) => (
  <p className="font-mono text-sm text-light-text dark:text-dark-text">
    <span className={accent}>$</span> {children}
  </p>
);

const Stats = () => {
  const { t, language } = useContext(LanguageContext);
  const { stats: githubStats, loading, error } = useGithubStats(USERNAME);
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const fr = language === "fr";

  useEffect(() => {
    // Désactiver la restauration automatique du scroll
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const timer = setTimeout(() => window.scrollTo(0, 0), 0);
    return () => {
      clearTimeout(timer);
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "auto";
      }
    };
  }, []);

  if (loading) {
    return (
      <Shell>
        <div className="min-h-[50vh] flex flex-col justify-center gap-2" role="status">
          <Prompt>gh api users/{USERNAME}</Prompt>
          <p className={`font-mono text-sm ${muted}`}>
            {t.stats.loading}{" "}
            <span
              aria-hidden="true"
              className="inline-block w-2 h-[15px] align-[-2px] bg-light-accent dark:bg-dark-accent animate-blink"
            />
          </p>
        </div>
      </Shell>
    );
  }

  if (error || !githubStats) {
    return (
      <Shell>
        <div className="min-h-[50vh] flex flex-col justify-center gap-2" role="alert">
          <Prompt>gh api users/{USERNAME}</Prompt>
          <p className="font-mono text-sm text-red-500">error: {t.stats.error}</p>
        </div>
      </Shell>
    );
  }

  const { bio, location, company } = githubStats;
  const profile = [
    ["bio", bio],
    ["location", location],
    ["company", company],
  ].filter(([, v]) => v);

  return (
    <Shell>
      {/* En-tête */}
      <header className="motion-safe:animate-fade-up">
        <p className={`font-mono text-xs uppercase tracking-[0.08em] ${accent}`}>
          {"// github · "}
          {USERNAME}
        </p>
        <h1 className="mt-4 text-4xl sm:text-5xl font-semibold leading-[1.05] tracking-[-0.035em] text-light-text dark:text-dark-text">
          {t.stats.title}
        </h1>
        <p className={`mt-3 text-lg ${muted}`}>{t.stats.subtitle}</p>

        {profile.length > 0 && (
          <div className="mt-8 max-w-2xl overflow-hidden rounded-lg border font-mono text-[13px] leading-[1.75] border-light-text/10 bg-light-bg dark:border-dark-bg dark:bg-dark-surface">
            <div className="border-b px-4 py-1.5 text-[11px] border-light-text/10 text-light-text-secondary dark:border-dark-bg dark:text-dark-text/40">
              ~/{USERNAME} — zsh
            </div>
            <div className="px-4 py-3">
              <Prompt>gh api users/{USERNAME}</Prompt>
              {profile.map(([key, value]) => (
                <div key={key} className="flex gap-3">
                  <span className={`w-20 shrink-0 ${accent}`}>{key}</span>
                  <span className={muted}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Chiffres clés */}
      <div className="mt-10 mb-8">
        <KpiStrip
          items={[
            [githubStats.publicRepos, t.stats.publicRepos],
            [githubStats.totalStars, t.stats.totalStars],
            [githubStats.followers, t.stats.followers],
            [githubStats.yearsActive, fr ? "ans d'activité" : "years active"],
          ]}
        />
      </div>

      <MetricsGrid stats={githubStats} />

      <ContributionGraph username={USERNAME} />

      <LanguageChart topLanguages={githubStats.topLanguages} />

      <RepoList
        repos={githubStats.allRepos}
        allLanguages={githubStats.allLanguages}
        selectedLanguage={selectedLanguage}
        onLanguageChange={setSelectedLanguage}
        totalRepos={githubStats.publicRepos}
      />

      {/* Projets récents */}
      {githubStats.recentRepos?.length > 0 && (
        <section className="mt-16">
          <SectionHeading
            index="04"
            title={fr ? "Récents" : "Recent"}
            subtitle={fr ? "derniers dépôts créés" : "latest repositories"}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {githubStats.recentRepos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-lg border p-5 transition-colors border-light-text/10 bg-light-bg hover:border-light-accent dark:border-dark-bg dark:bg-dark-surface dark:hover:border-dark-accent"
              >
                <h3 className="font-mono text-base font-medium text-light-text group-hover:text-light-accent dark:text-dark-text dark:group-hover:text-dark-accent">
                  {repo.name}
                </h3>
                <p className={`mt-2 mb-4 text-sm line-clamp-2 ${muted}`}>
                  {repo.description || t.stats.noDescription}
                </p>
                <div className={`flex justify-between font-mono text-xs ${muted}`}>
                  <span>
                    {new Date(repo.created_at).toLocaleDateString(fr ? "fr-FR" : "en-US")}
                  </span>
                  <span>★ {repo.stargazers_count}</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      <div className="mt-14">
        <a
          href={`https://github.com/${USERNAME}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 font-mono text-sm font-medium transition-colors duration-200 bg-light-accent text-white hover:bg-light-hover dark:bg-dark-accent dark:text-dark-deep dark:hover:bg-dark-text"
        >
          <FaGithub size={16} aria-hidden="true" />
          {t.stats.viewGithub} ↗
        </a>
      </div>
    </Shell>
  );
};

export default Stats;
