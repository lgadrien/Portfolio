/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Space Grotesk", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "Menlo", "monospace"],
      },
      colors: {
        // Dark Mode - Discord-like Gray
        "dark-deep": "#1a1c20",
        "dark-bg": "#313338",
        "dark-surface": "#2B2D31",
        "dark-accent": "#8B5CF6",
        "dark-text": "#F3F4F6",

        // Light Mode - Electric Slate
        "light-bg": "#FFFFFF",
        "light-surface": "#F8FAFC",
        "light-accent": "#7C3AED",
        "light-hover": "#8B5CF6",
        "light-text": "#1E293B",
        "light-text-secondary": "#64748B",
      },
      keyframes: {
        marquee: { to: { transform: "translateX(-50%)" } },
        blink: { "50%": { opacity: "0" } },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        blink: "blink 1s steps(1) infinite",
        "fade-up": "fade-up .7s cubic-bezier(.25,1,.5,1) both",
      },
    },
  },
  plugins: [],
};
