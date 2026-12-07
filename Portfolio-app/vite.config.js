import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// En dev, sert la fonction Vercel /api/github-stats avec le même code qu'en prod
// (GITHUB_TOKEN optionnel lu dans .env, jamais exposé au navigateur).
const devApi = () => ({
  name: "dev-api",
  configureServer(server) {
    const env = loadEnv(server.config.mode, server.config.envDir, "GITHUB_");
    if (env.GITHUB_TOKEN) process.env.GITHUB_TOKEN = env.GITHUB_TOKEN;

    server.middlewares.use("/api/github-stats", async (req, res) => {
      const { default: handler } = await import("./api/github-stats.js");
      // Shim minimal de l'API de réponse Vercel utilisée par le handler
      res.status = (code) => {
        res.statusCode = code;
        return res;
      };
      res.json = (body) => {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(body));
      };
      await handler(req, res);
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), devApi()],
  build: {
    // Optimisation du bundle
    rollupOptions: {
      output: {
        // Code splitting manuel pour séparer les dépendances lourdes
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          icons: ["react-icons/fa", "react-icons/di", "react-icons/si"],
          "ui-libs": ["react-toastify"],
          email: ["@emailjs/browser"],
        },
      },
    },
    // Optimisation des chunks
    chunkSizeWarningLimit: 1000,
    // Minification agressive
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true, // Supprimer les console.log en production
        drop_debugger: true,
      },
    },
  },
  // Optimisation du serveur de développement
  server: {
    port: 3000,
  },
  // Optimisation des dépendances
  optimizeDeps: {
    include: ["react", "react-dom", "react-router-dom"],
  },
});
