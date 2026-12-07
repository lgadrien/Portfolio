import React, { useContext } from "react";
import { motion } from "framer-motion";
import { LanguageContext } from "../../context/LanguageContext";
import SectionHeading from "../SectionHeading";

// Ramp d'opacité de l'accent : le langage le plus utilisé est le plus opaque
const RAMP = [
  "rgba(139,92,246,1)",
  "rgba(139,92,246,0.75)",
  "rgba(139,92,246,0.5)",
  "rgba(139,92,246,0.3)",
];

const LanguageChart = ({ topLanguages }) => {
  const { language } = useContext(LanguageContext);

  return (
    <div className="mb-16">
      <SectionHeading
        index="02"
        title={language === "fr" ? "Langages" : "Languages"}
        subtitle={language === "fr" ? "répartition de mes dépôts publics" : "split of my public repos"}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {topLanguages.map((lang, index) => {
          const color = RAMP[index] ?? "#64748B";

          return (
            <motion.div
              key={lang.language}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative overflow-hidden rounded-lg border border-light-text/10 bg-light-bg dark:border-dark-bg dark:bg-dark-surface p-5 group hover:border-light-accent/30 dark:hover:border-dark-accent/30 transition-colors duration-300"
            >
              <div className="flex justify-between items-end mb-3 relative z-10">
                <span className="text-lg font-bold text-light-text dark:text-dark-text">
                  {lang.language}
                </span>
                <span className="font-mono text-2xl font-black text-light-text dark:text-dark-text opacity-80">
                  {lang.percentage}%
                </span>
              </div>

              {/* Progress Bar Container */}
              <div className="h-2 w-full bg-light-text/10 dark:bg-dark-bg rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${lang.percentage}%` }}
                  transition={{
                    duration: 1,
                    delay: 0.5 + index * 0.1,
                    ease: "easeOut",
                  }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: color }}
                />
              </div>

              {/* Background Glow */}
              <div
                className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full opacity-10 blur-2xl transition-transform duration-500 group-hover:scale-150"
                style={{ backgroundColor: color }}
              ></div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default LanguageChart;
