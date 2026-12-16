import type { Metadata } from "next";

import { AuthProvider } from "@/components/auth/auth-provider";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Panel admin",
  description:
    "Gestion des comptes clients, crédits articles et validation des soumissions.",
  path: "/admin",
  noIndex: true,
});

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthProvider>{children}</AuthProvider>;
}
