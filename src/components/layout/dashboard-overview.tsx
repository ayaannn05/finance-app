const cards = [
  "Total Balance",
  "Total Assets",
  "Total Liabilities",
  "Net Worth",
  "Monthly Income",
  "Monthly Expenses",
  "Monthly Savings",
  "Savings Rate",
  "Budget Usage",
  "Financial Health Score",
];

export function DashboardOverview() {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
      {cards.map((card) => (
        <article key={card} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{card}</h2>
          <p className="mt-2 h-7 w-24 animate-pulse rounded bg-slate-200 dark:bg-slate-700" />
        </article>
      ))}
    </section>
  );
}
