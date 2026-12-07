import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

const LINKS = [
  ["github", "https://github.com/lgadrien"],
  ["linkedin", "https://www.linkedin.com/in/adrien-le-guen/"],
  ["email", "mailto:adrien.leguen.p@gmail.com"],
];

const Footer = () => {
  const { t } = useContext(LanguageContext);

  return (
    <footer className="relative z-10 border-t font-mono text-xs border-light-text/10 bg-light-bg text-light-text-secondary dark:border-dark-bg dark:bg-dark-deep dark:text-dark-text/50">
      <div className="mx-auto max-w-6xl px-5 lg:px-10 py-6 flex flex-col sm:flex-row gap-3 justify-between items-center">
        <p>
          © {new Date().getFullYear()} Adrien Le Guen · {t.footer.rights}
        </p>
        <nav className="flex gap-5" aria-label="Réseaux">
          {LINKS.map(([name, href]) => (
            <a
              key={name}
              href={href}
              {...(href.startsWith("http") && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
              className="py-3.5 sm:py-0 transition-colors hover:text-light-accent dark:hover:text-dark-accent"
            >
              {name} ↗
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
