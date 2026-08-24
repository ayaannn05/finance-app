"use client";

import { QueryProvider } from "@/components/feature/query-provider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <QueryProvider>{children}</QueryProvider>;
}
