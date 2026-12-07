import { useContext } from "react";
import { motion } from "framer-motion";
import { FaCodeBranch, FaChartLine, FaCode } from "react-icons/fa";
import { LanguageContext } from "../../context/LanguageContext";

const MetricItem = ({ icon: Icon, title, value, color, subValue, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
      className="relative overflow-hidden rounded-lg border border-light-text/10 bg-light-bg dark:border-dark-bg dark:bg-dark-surface p-6 group"
    >
      <div className="flex items-start justify-between">
        <div className="flex flex-col">
          <span className="text-sm font-medium mb-1 text-light-text-secondary dark:text-dark-text/60">
            {title}
          </span>
          <span className="font-mono text-3xl font-bold text-light-text dark:text-dark-text">
            {value}
          </span>
          {subValue && (
            <span className="font-mono text-xs text-light-text-secondary dark:text-dark-text/50 mt-1">{subValue}</span>
          )}
        </div>
        <div className={`p-3 rounded-lg bg-light-accent/10 dark:bg-dark-accent/15 ${color}`}>
          <Icon className={`text-2xl ${color}`} />
        </div>
      </div>

      {/* Background Decoration */}
      <div
        className="absolute top-0 right-0 w-32 h-full opacity-5 -skew-x-12 transform translate-x-8 bg-light-accent dark:bg-dark-accent"
      />
    </motion.div>
  );
};

const MetricsGrid = ({ stats }) => {
  const { language } = useContext(LanguageContext);
  const { totalForks, averageStarsPerRepo, reposWithDescription, publicRepos } =
    stats;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
      <MetricItem
        index={0}
        icon={FaCodeBranch}
        title={language === "fr" ? "Forks totaux" : "Total Forks"}
        value={totalForks}
        color="text-light-accent dark:text-dark-accent"
      />

      <MetricItem
        index={1}
        icon={FaChartLine}
        title={language === "fr" ? "Moyenne par repo" : "Avg per Repo"}
        value={averageStarsPerRepo}
        subValue="Stars / Repo"
        color="text-light-accent dark:text-dark-accent"
      />

      <MetricItem
        index={2}
        icon={FaCode}
        title={language === "fr" ? "Repos documentés" : "Documented Repos"}
        value={`${reposWithDescription}/${publicRepos}`}
        subValue={language === "fr" ? "Avec description" : "With description"}
        color="text-light-accent dark:text-dark-accent"
      />
    </div>
  );
};

export default MetricsGrid;
