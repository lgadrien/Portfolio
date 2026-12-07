import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import SectionHeading from "../SectionHeading";
import {
  DiHtml5,
  DiCss3,
  DiDocker,
  DiPython,
  DiReact,
  DiJavascript1,
  DiNodejsSmall,
  DiMysql,
  DiPhotoshop,
} from "react-icons/di";
import {
  SiNextdotjs,
  SiVuedotjs,
  SiPostman,
  SiCanva,
  SiExpress,
  SiTailwindcss,
  SiMongodb,
  SiPandas,
  SiDataiku,
  SiStreamlit,
  SiPowerbi,
  SiPostgresql,
} from "react-icons/si";
import { FaFigma } from "react-icons/fa";

// Relevé groupé par domaine : [domaine FR, domaine EN, technos]
const LEDGER = [
  [
    "Data",
    "Data",
    [
      ["Python", DiPython, "https://www.python.org"],
      ["Pandas", SiPandas, "https://pandas.pydata.org/"],
      ["PostgreSQL", SiPostgresql, "https://www.postgresql.org/"],
      ["MySQL", DiMysql, "https://www.mysql.com/"],
      ["MongoDB", SiMongodb, "https://www.mongodb.com/"],
      ["Power BI", SiPowerbi, "https://powerbi.microsoft.com/"],
      ["Dataiku", SiDataiku, "https://www.dataiku.com/"],
      ["Streamlit", SiStreamlit, "https://streamlit.io/"],
    ],
  ],
  [
    "Web",
    "Web",
    [
      ["React", DiReact, "https://react.dev/"],
      ["Next.js", SiNextdotjs, "https://nextjs.org/"],
      ["Vue.js", SiVuedotjs, "https://vuejs.org/"],
      ["Node.js", DiNodejsSmall, "https://nodejs.org/"],
      ["Express.js", SiExpress, "https://expressjs.com/"],
      ["Tailwind CSS", SiTailwindcss, "https://tailwindcss.com/"],
      ["JavaScript", DiJavascript1, "https://developer.mozilla.org/en-US/docs/Web/JavaScript"],
      ["HTML5", DiHtml5, "https://developer.mozilla.org/en-US/docs/Web/HTML"],
      ["CSS3", DiCss3, "https://developer.mozilla.org/en-US/docs/Web/CSS"],
    ],
  ],
  [
    "Outils",
    "Tools",
    [
      ["Docker", DiDocker, "https://www.docker.com/"],
      ["Postman", SiPostman, "https://www.postman.com/"],
    ],
  ],
  [
    "Design",
    "Design",
    [
      ["Figma", FaFigma, "https://www.figma.com/"],
      ["Canva", SiCanva, "https://www.canva.com/"],
      ["Photoshop", DiPhotoshop, "https://www.adobe.com/products/photoshop.html"],
    ],
  ],
];

const TechSkills = () => {
  const { t, language } = useContext(LanguageContext);

  return (
    <div className="mx-auto max-w-6xl px-5 lg:px-10">
      <SectionHeading index="01" title={t.nav.skills} subtitle={t.skills.subtitle} />

      <dl className="border-t font-mono border-light-text/10 dark:border-dark-bg">
        {LEDGER.map(([fr, en, techs]) => (
          <div
            key={en}
            className="grid gap-3 md:grid-cols-[140px_1fr] md:gap-6 py-5 border-b border-light-text/10 dark:border-dark-bg"
          >
            <dt className="flex md:flex-col items-baseline md:items-start gap-3 md:gap-1 text-xs uppercase tracking-[0.08em] text-light-text-secondary dark:text-dark-text/50">
              <span className="text-sm font-bold text-light-text dark:text-dark-text">
                {language === "fr" ? fr : en}
              </span>
              <span>
                {String(techs.length).padStart(2, "0")} {language === "fr" ? "technos" : "techs"}
              </span>
            </dt>
            <dd className="flex flex-wrap gap-2">
              {techs.map(([name, Icon, href]) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-md border px-3 py-3 md:py-2 text-[13px] transition-colors duration-200 border-light-text/10 bg-light-bg text-light-text hover:border-light-accent hover:text-light-accent dark:border-dark-bg dark:bg-dark-surface dark:text-dark-text/85 dark:hover:border-dark-accent dark:hover:text-dark-accent"
                >
                  <Icon
                    aria-hidden="true"
                    className="w-4 h-4 text-light-text-secondary group-hover:text-current dark:text-dark-text/50"
                  />
                  {name}
                </a>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default TechSkills;
