// Bande de chiffres clés façon relevé : items = [[valeur, libellé], ...] (4 max par ligne en desktop).
const KpiStrip = ({ items }) => (
  <dl className="grid grid-cols-2 lg:grid-cols-4 border-y border-light-text/10 dark:border-dark-bg">
    {items.map(([value, label], i) => (
      <div
        key={label}
        className={`flex flex-col-reverse justify-end px-5 py-5 border-light-text/10 dark:border-dark-bg ${
          i % 2 === 0 ? "border-r" : "lg:border-r"
        } ${i < 2 ? "border-b lg:border-b-0" : ""} lg:last:border-r-0`}
      >
        <dt className="mt-1 text-sm text-light-text-secondary dark:text-dark-text/55">{label}</dt>
        <dd className="font-mono text-xl lg:text-2xl font-bold tracking-tight text-light-text dark:text-dark-text">
          {value}
        </dd>
      </div>
    ))}
  </dl>
);

export default KpiStrip;
