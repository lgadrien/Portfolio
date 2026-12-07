import React, { useContext, useEffect, useState, useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ThemeContext } from "../../context/ThemeContext";
import { LanguageContext } from "../../context/LanguageContext";
import SectionHeading from "../SectionHeading";
import { getGithubContributions } from "../../services/githubService";

const ContributionGraph = ({ username }) => {
  const { darkMode } = useContext(ThemeContext);
  const { language } = useContext(LanguageContext);
  const [data, setData] = useState([]);
  const [range, setRange] = useState("1Y"); // 7D, 1M, 6M, 1Y, YTD, MAX
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const contributions = await getGithubContributions(username);

      // Trier par date croissante (Anciens -> Récents)
      const sortedContributions = contributions.sort(
        (a, b) => new Date(a.date) - new Date(b.date)
      );

      setData(sortedContributions);
      setLoading(false);
    };
    fetchData();
  }, [username]);

  const filteredData = useMemo(() => {
    if (!data || data.length === 0) return [];

    const now = new Date();
    // On normalise "now" à la fin de la journée pour inclure toutes les données d'aujourd'hui
    now.setHours(23, 59, 59, 999);

    let startDate = new Date(now);

    switch (range) {
      case "7D":
        // D'aujourd'hui à il y a 6 jours en arrière (total 7 jours)
        startDate.setDate(now.getDate() - 6);
        startDate.setHours(0, 0, 0, 0); // Début de la journée cible
        break;
      case "1M":
        startDate.setMonth(now.getMonth() - 1);
        startDate.setHours(0, 0, 0, 0);
        break;
      case "6M":
        startDate.setMonth(now.getMonth() - 6);
        startDate.setHours(0, 0, 0, 0);
        break;
      case "1Y":
        startDate.setFullYear(now.getFullYear() - 1);
        startDate.setHours(0, 0, 0, 0);
        break;
      case "YTD":
        startDate = new Date(now.getFullYear(), 0, 1); // 1er Janvier de l'année en cours
        break;
      case "MAX":
        return data; // Pas de filtre temporel, on renvoie tout le dataset trié
      default:
        startDate.setFullYear(now.getFullYear() - 1);
    }

    // Filtrer les données : Date >= startDate
    return data.filter((item) => {
      const itemDate = new Date(item.date);
      return itemDate >= startDate && itemDate <= now;
    });
  }, [data, range]);

  // Calcul du total sur la période affichée
  const totalContributions = useMemo(() => {
    return filteredData.reduce((acc, curr) => acc + curr.count, 0);
  }, [filteredData]);

  const ranges = [
    { label: "7J", value: "7D" },
    { label: "1M", value: "1M" },
    { label: "6M", value: "6M" },
    { label: "1 An", value: "1Y" },
    { label: "Max", value: "MAX" },
  ];

  /* Configuration du graph */
  const chartColor = darkMode ? "#8B5CF6" : "#7C3AED"; // Accent
  const fillColor = "url(#colorPv)";

  if (loading) {
    return (
      <div className="mb-12 animate-pulse">
        <div className="h-8 w-48 bg-light-text/10 dark:bg-dark-surface rounded mb-4"></div>
        <div className="h-[300px] bg-light-text/10 dark:bg-dark-surface rounded-lg"></div>
      </div>
    );
  }

  return (
    <div className="mb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <SectionHeading
          index="01"
          title="Contributions"
          subtitle={`${totalContributions} ${
            language === "fr" ? "contributions sur la période" : "contributions in range"
          }`}
          className=""
        />

        {/* Range Selectors */}
        <div className="flex flex-wrap gap-1 p-1 rounded-lg border border-light-text/10 bg-light-bg dark:border-dark-bg dark:bg-dark-surface">
          {ranges.map((r) => (
            <button
              key={r.value}
              onClick={() => setRange(r.value)}
              aria-pressed={range === r.value}
              className={`font-mono max-md:min-h-11 px-3 py-1.5 text-xs font-semibold rounded-md transition-all duration-200 ${
                range === r.value
                  ? "bg-light-accent text-light-bg dark:bg-dark-accent dark:text-dark-deep"
                  : "text-light-text-secondary hover:text-light-text hover:bg-light-text/5 dark:text-dark-text/60 dark:hover:text-dark-text dark:hover:bg-dark-bg"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="w-full h-[350px] rounded-lg border border-light-text/10 bg-light-bg dark:border-dark-bg dark:bg-dark-surface p-4 transition-all duration-300"
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={chartColor} stopOpacity={0.8} />
                <stop offset="95%" stopColor={chartColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke={darkMode ? "#313338" : "rgba(30,41,59,0.12)"}
            />
            <XAxis
              dataKey="date"
              tick={{ fill: darkMode ? "rgba(243,244,246,0.6)" : "#64748B", fontSize: 12 }}
              tickFormatter={(str) => {
                const d = new Date(str);
                return d.toLocaleDateString(
                  language === "fr" ? "fr-FR" : "en-US",
                  { month: "short", day: "numeric" }
                );
              }}
              minTickGap={30}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: darkMode ? "rgba(243,244,246,0.6)" : "#64748B", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: darkMode ? "#2B2D31" : "#FFFFFF",
                borderColor: darkMode ? "#313338" : "rgba(30,41,59,0.12)",
                borderRadius: "0.5rem",
                color: darkMode ? "#F3F4F6" : "#1E293B",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
              }}
              itemStyle={{ color: chartColor }}
              labelFormatter={(label) =>
                new Date(label).toLocaleDateString(
                  language === "fr" ? "fr-FR" : "en-US",
                  {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  }
                )
              }
            />
            <Area
              type="monotone"
              dataKey="count"
              stroke={chartColor}
              strokeWidth={3}
              fillOpacity={1}
              fill={fillColor}
              animationDuration={800}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ContributionGraph;
