import { useContext, useState } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import { LanguageContext } from "../../context/LanguageContext";
import { createPortal } from "react-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailjs from "@emailjs/browser";
import logger from "../../utils/logger";
import SectionHeading from "../SectionHeading";

const EMAIL = "adrien.leguen.p@gmail.com";

const CHANNELS = [
  ["email", EMAIL, `mailto:${EMAIL}`],
  ["linkedin", "in/adrien-le-guen", "https://www.linkedin.com/in/adrien-le-guen/"],
  ["github", "lgadrien", "https://github.com/lgadrien"],
];

const fieldClass = (hasError) =>
  `w-full rounded-md border px-4 py-3 text-[15px] transition-colors duration-200 focus:outline-none focus:ring-2 bg-light-bg text-light-text placeholder:text-light-text-secondary/70 dark:bg-dark-surface dark:text-dark-text dark:placeholder:text-dark-text/35 ${
    hasError
      ? "border-red-500 focus:ring-red-500/40"
      : "border-light-text/15 focus:border-light-accent focus:ring-light-accent/25 dark:border-dark-bg dark:focus:border-dark-accent dark:focus:ring-dark-accent/25"
  }`;

const labelClass =
  "mb-1.5 block font-mono text-xs uppercase tracking-[0.08em] text-light-text-secondary dark:text-dark-text/55";

const ContactForm = () => {
  const { darkMode } = useContext(ThemeContext);
  const { t } = useContext(LanguageContext);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim() || formData.name.length < 2) {
      newErrors.name = t.contact.form.nameError;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = t.contact.form.emailError;
    }

    if (!formData.message.trim() || formData.message.length < 10) {
      newErrors.message = t.contact.form.messageError;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      toast.error(t.contact.form.invalidMessage, {
        position: "top-right",
        autoClose: 3000,
        theme: darkMode ? "dark" : "light",
      });
      return;
    }

    setIsSubmitting(true);

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        event.target,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        (result) => {
          logger.success("Email envoyé avec succès:", result.text);
          toast.success(t.contact.form.successMessage, {
            position: "top-right",
            autoClose: 3000,
            theme: darkMode ? "dark" : "light",
          });
          setFormData({ name: "", email: "", message: "" });
          event.target.reset();
        },
        (error) => {
          logger.error("Erreur lors de l'envoi de l'email:", error.text);
          toast.error(t.contact.form.errorMessage, {
            position: "top-right",
            autoClose: 3000,
            theme: darkMode ? "dark" : "light",
          });
        }
      )
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  const fields = [
    ["name", "text", t.contact.form.name, t.contact.form.namePlaceholder],
    ["email", "email", t.contact.form.email, t.contact.form.emailPlaceholder],
  ];

  return (
    <div className="mx-auto max-w-6xl px-5 lg:px-10">
      {/* Rendu dans <body> : sinon coincé dans le calque z-10 de la page, sous le header fixe */}
      {createPortal(<ToastContainer style={{ top: "6rem" }} />, document.body)}
      <SectionHeading index="03" title={t.contact.title} subtitle={t.contact.subtitle} />

      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
        {/* Canaux directs */}
        <div className="font-mono text-sm">
          <p className="mb-4 text-light-text dark:text-dark-text">
            <span className="text-light-accent dark:text-dark-accent">$</span> cat contact.txt
          </p>
          <ul className="border-t border-light-text/10 dark:border-dark-bg">
            {CHANNELS.map(([key, value, href]) => (
              <li key={key} className="border-b border-light-text/10 dark:border-dark-bg">
                <a
                  href={href}
                  {...(href.startsWith("http") && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="group flex items-baseline justify-between gap-4 py-4 transition-colors"
                >
                  <span className="w-20 shrink-0 text-xs uppercase tracking-[0.08em] text-light-text-secondary dark:text-dark-text/50">
                    {key}
                  </span>
                  <span className="flex-1 truncate text-light-text group-hover:text-light-accent dark:text-dark-text dark:group-hover:text-dark-accent">
                    {value}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-light-accent transition-transform group-hover:translate-x-1 dark:text-dark-accent"
                  >
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map(([name, type, label, placeholder]) => (
              <div key={name}>
                <label htmlFor={name} className={labelClass}>
                  {label}
                </label>
                <input
                  type={type}
                  id={name}
                  name={name}
                  required
                  value={formData[name]}
                  onChange={handleChange}
                  placeholder={placeholder}
                  aria-required="true"
                  aria-invalid={errors[name] ? "true" : "false"}
                  aria-describedby={errors[name] ? `${name}-error` : undefined}
                  className={fieldClass(errors[name])}
                />
                {errors[name] && (
                  <p id={`${name}-error`} className="mt-1.5 text-sm text-red-500" role="alert">
                    {errors[name]}
                  </p>
                )}
              </div>
            ))}
          </div>
          <div>
            <label htmlFor="message" className={labelClass}>
              {t.contact.form.message}
            </label>
            <textarea
              id="message"
              name="message"
              rows="6"
              required
              value={formData.message}
              onChange={handleChange}
              placeholder={t.contact.form.messagePlaceholder}
              aria-required="true"
              aria-invalid={errors.message ? "true" : "false"}
              aria-describedby={errors.message ? "message-error" : undefined}
              className={`${fieldClass(errors.message)} resize-none`}
            />
            {errors.message && (
              <p id="message-error" className="mt-1.5 text-sm text-red-500" role="alert">
                {errors.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 font-mono text-sm font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 bg-light-accent text-white hover:bg-light-hover dark:bg-dark-accent dark:text-dark-deep dark:hover:bg-dark-text"
          >
            {isSubmitting ? (
              <>
                <span
                  aria-hidden="true"
                  className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin"
                />
                {t.contact.form.sending}
              </>
            ) : (
              <>
                {t.contact.form.send} <span aria-hidden="true">→</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
