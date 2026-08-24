import Link from "next/link";

const navigation = [
  { label: "Dashboard", href: "/" },
  { label: "Transactions", href: "/transactions" },
  { label: "Accounts", href: "/accounts" },
  { label: "Budgets", href: "/budgets" },
  { label: "Goals", href: "/goals" },
  { label: "Analytics", href: "/analytics" },
  { label: "Investments", href: "/investments" },
  { label: "Credit Cards", href: "/credit-cards" },
  { label: "Recurring Payments", href: "/recurring-payments" },
  { label: "AI Assistant", href: "/ai-assistant" },
  { label: "Reports", href: "/reports" },
  { label: "Notifications", href: "/notifications" },
  { label: "Settings", href: "/settings" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      <div className="mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 lg:grid-cols-[260px_1fr]">
        <aside className="border-b border-slate-200 p-4 lg:border-r lg:border-b-0 dark:border-slate-800">
          <div className="mb-6 text-lg font-semibold">Finance App</div>
          <nav className="grid gap-1">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-200 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </aside>
        <main className="p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
