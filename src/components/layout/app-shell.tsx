"use client";

import { AuthProvider } from "@/components/auth/auth-provider";

/** Ancien shell privé. Le site public passe par SiteChrome. */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <main className="flex-1">{children}</main>
    </AuthProvider>
  );
}
