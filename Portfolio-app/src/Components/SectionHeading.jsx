// Titre de section partagé : « 02 / Compétences » + sous-titre en commentaire.
const SectionHeading = ({ index, title, subtitle, className = "mb-10" }) => (
  <header className={className}>
    <h2 className="flex items-baseline gap-3 text-3xl lg:text-4xl font-semibold tracking-[-0.03em] text-light-text dark:text-dark-text">
      <span className="font-mono text-sm font-medium text-light-accent dark:text-dark-accent">
        {index} /
      </span>
      {title}
    </h2>
    {subtitle && (
      <p className="mt-2 font-mono text-sm text-light-text-secondary dark:text-dark-text/50">
        {"// "}
        {subtitle}
      </p>
    )}
  </header>
);

export default SectionHeading;
