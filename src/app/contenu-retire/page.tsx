import type { Metadata } from "next";
import Link from "next/link";

import { buildMetadata } from "@/lib/seo/metadata";

const goneMetadata = buildMetadata({
  title: "Contenu retiré",
  description:
    "Cette fiche a été retirée définitivement et n’est plus disponible sur Manchoufouch.",
  path: "/contenu-retire",
  noIndex: true,
});

export const metadata: Metadata = {
  ...goneMetadata,
  alternates: undefined,
  openGraph: goneMetadata.openGraph
    ? { ...goneMetadata.openGraph, url: undefined }
    : undefined,
};

export default function GonePage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-start px-4 py-24 sm:px-6">
      <p className="text-sm font-medium text-[#F59E0B]">410</p>
      <h1 className="mt-3 text-4xl font-semibold text-white">
        Cette page a été retirée
      </h1>
      <p className="mt-4 text-zinc-400">
        Le contenu demandé n’est plus disponible. Il a été supprimé
        définitivement.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-[#7C3AED] px-5 py-2.5 text-sm font-medium text-white"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
