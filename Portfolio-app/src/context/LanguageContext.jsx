import { createContext, useState, useEffect } from "react";

export const LanguageContext = createContext();

const translations = {
  fr: {
    nav: {
      skills: "Compétences",
      projects: "Projets",
      timeline: "Parcours",
      contact: "Contact",
    },
    home: {
      downloadCV: "Télécharger mon CV",
    },
    skills: {
      subtitle: "Les technos que j'utilise au quotidien",
    },
    projects: {
      subtitle: "Ce que j'ai construit, code à l'appui",
      demo: "démo",
    },
    timeline: {
      subtitle: "Les étapes qui ont marqué mon parcours",
    },
    stats: {
      title: "Activité GitHub & Réalisations",
      subtitle: "Mes statistiques GitHub et l'évolution de mes projets",
      publicRepos: "Dépôts publics",
      totalStars: "Stars totales",
      followers: "Followers",
      viewGithub: "Voir mon profil GitHub complet",
      noDescription: "Pas de description",
      loading: "Chargement...",
      error: "Impossible de charger les statistiques GitHub",
    },
    contact: {
      title: "Me Contacter",
      subtitle: "N'hésitez pas à me contacter",
      form: {
        name: "Nom",
        namePlaceholder: "Votre nom",
        nameError: "Le nom doit contenir au moins 2 caractères",
        email: "Email",
        emailPlaceholder: "votre.email@exemple.com",
        emailError: "Veuillez entrer une adresse email valide",
        message: "Message",
        messagePlaceholder: "Votre message...",
        messageError: "Le message doit contenir au moins 10 caractères",
        send: "Envoyer",
        sending: "Envoi en cours...",
        successMessage:
          "Merci pour votre message. Je vous répondrai rapidement.",
        errorMessage: "Une erreur s'est produite. Veuillez réessayer.",
        invalidMessage: "Vérifiez les champs en rouge.",
      },
    },
    footer: {
      rights: "Tous droits réservés",
    },
    error: {
      title: "404",
      message: "Oups ! La page que vous cherchez n'existe pas.",
      backHome: "Retour à l'accueil",
    },
  },
  en: {
    nav: {
      skills: "Skills",
      projects: "Projects",
      timeline: "Journey",
      contact: "Contact",
    },
    home: {
      downloadCV: "Download my CV",
    },
    skills: {
      subtitle: "Technologies I use every day",
    },
    projects: {
      subtitle: "Things I've built, code included",
      demo: "demo",
    },
    timeline: {
      subtitle: "Key steps of my journey",
    },
    stats: {
      title: "GitHub Activity & Achievements",
      subtitle: "My GitHub statistics and project evolution",
      publicRepos: "Public repos",
      totalStars: "Total stars",
      followers: "Followers",
      viewGithub: "View my full GitHub profile",
      noDescription: "No description",
      loading: "Loading...",
      error: "Unable to load GitHub statistics",
    },
    contact: {
      title: "Contact Me",
      subtitle: "Feel free to reach out",
      form: {
        name: "Name",
        namePlaceholder: "Your name",
        nameError: "Name must contain at least 2 characters",
        email: "Email",
        emailPlaceholder: "your.email@example.com",
        emailError: "Please enter a valid email address",
        message: "Message",
        messagePlaceholder: "Your message...",
        messageError: "Message must contain at least 10 characters",
        send: "Send",
        sending: "Sending...",
        successMessage: "Thank you for your message. I will reply soon.",
        errorMessage: "An error occurred. Please try again.",
        invalidMessage: "Please check the fields in red.",
      },
    },
    footer: {
      rights: "All rights reserved",
    },
    error: {
      title: "404",
      message: "Oops! The page you're looking for doesn't exist.",
      backHome: "Back to home",
    },
  },
};

const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    // Vérifier d'abord si une langue est sauvegardée
    const saved = localStorage.getItem("language");
    if (saved) {
      return saved;
    }

    // Sinon, détecter la langue du navigateur
    const browserLang = navigator.language || navigator.userLanguage;
    const langCode = browserLang.split("-")[0]; // Prendre seulement 'en' de 'en-US'

    // Retourner 'en' si le navigateur est en anglais, sinon 'fr' par défaut
    return langCode === "en" ? "en" : "fr";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "fr" ? "en" : "fr"));
  };

  const setLanguageManually = (lang) => {
    setLanguage(lang);
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider
      value={{ language, toggleLanguage, setLanguageManually, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageProvider;
