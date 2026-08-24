import { AppShell } from "@/components/layout/app-shell";
import { DashboardOverview } from "@/components/layout/dashboard-overview";

export default function Home() {
  return (
    <AppShell>
      <header className="mb-6">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Secure personal finance dashboard scaffold with modular architecture.
        </p>
      </header>
      <DashboardOverview />
    </AppShell>
  );
}
