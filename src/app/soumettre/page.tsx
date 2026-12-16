import type { Metadata } from "next";

import { Breadcrumb } from "@/components/annonces/breadcrumb";
import { SubmissionForm } from "@/components/soumettre/submission-form";
import { CATEGORIES } from "@/data/annonces";
import { buildMetadata } from "@/lib/seo/metadata";

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Soumettre une annonce digitale",
    description:
      "Proposez un site, une marque ou une actualité digitale à la rédaction de Manchoufouch. Publication manuelle, sans lien sponsorisé.",
    path: "/soumettre",
  });
}

const CRITERIA = [
  "Le projet est réel : une URL, un compte ou une source publique permet de le vérifier.",
  "Il intéresse un lecteur du digital au Maroc ou à l'international, au-delà du cercle des fondateurs.",
  "La rubrique est identifiable : site, marque, tendance SEO ou outil.",
  "Ce n'est pas une demande de backlink, de widget, de texte masqué ou de ferme de liens.",
  "Les faits tiennent en quelques phrases : offre, cible, marché, date.",
  "La rédaction peut refuser, demander une précision ou réécrire. Rien n'est publié automatiquement.",
];

export default function SubmitPage() {
  const categories = CATEGORIES.map((category) => ({
    slug: category.slug,
    name: category.name,
    shortName: category.shortName,
    navLabel: category.navLabel,
  }));

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div>
        <Breadcrumb
          items={[
            { name: "Accueil", href: "/" },
            { name: "Soumettre une annonce" },
          ]}
        />
        <h1 className="mt-6 text-4xl font-semibold text-white sm:text-5xl">
          Soumettre une annonce
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-300">
          Proposez un nouveau site, une marque émergente ou une actualité
          digitale. Le formulaire vérifie que le dossier est complet, puis
          prépare un e-mail à la rédaction. Aucune donnée n&apos;est enregistrée
          sur le serveur.
        </p>
        <div className="mt-8">
          <SubmissionForm categories={categories} />
        </div>
      </div>
      <aside className="h-fit rounded-2xl border border-white/10 bg-[#111114] p-5 lg:sticky lg:top-28">
        <h2 className="text-lg font-semibold text-white">Critères de modération</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-zinc-300">
          {CRITERIA.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </aside>
    </div>
  );
}
