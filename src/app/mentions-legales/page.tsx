import type { Metadata } from "next";

import { Breadcrumb } from "@/components/annonces/breadcrumb";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Mentions légales",
    description:
      "Éditeur, contact et responsabilité éditoriale du site Manchoufouch, plateforme d'annonces digitales.",
    path: "/mentions-legales",
  });
}

export default function LegalPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumb
        items={[
          { name: "Accueil", href: "/" },
          { name: "Mentions légales" },
        ]}
      />
      <h1 className="mt-6 text-4xl font-semibold text-white">Mentions légales</h1>
      <div className="mt-8 space-y-5 text-[15px] leading-7 text-zinc-300">
        <p>
          Le site {SITE_CONFIG.url.replace(/^https?:\/\//, "")} est une
          publication éditoriale éditée sous le nom {SITE_CONFIG.name}. Il
          présente des annonces digitales, des repérages de marques et des
          notes sur le SEO et le digital.
        </p>
        <h2 className="pt-2 text-2xl font-semibold text-white">Contact</h2>
        <p>
          E-mail :{" "}
          <a className="text-[#C4B5FD] hover:text-white" href={`mailto:${SITE_CONFIG.email}`}>
            {SITE_CONFIG.email}
          </a>
          <br />
          Téléphone : {SITE_CONFIG.phone}
        </p>
        <p>
          Directeur de la publication : la rédaction {SITE_CONFIG.name}. Les
          demandes de correction se font à l&apos;adresse ci-dessus, avec
          l&apos;URL de la fiche et le fait à rectifier.
        </p>
        <h2 className="pt-2 text-2xl font-semibold text-white">Hébergement</h2>
        <p>
          Le site est servi via l&apos;infrastructure de déploiement retenue
          par l&apos;éditeur. Pour toute question relative à l&apos;hébergement,
          écrivez au contact indiqué plus haut : nous transmettons les
          coordonnées utiles de l&apos;hébergeur.
        </p>
        <h2 className="pt-2 text-2xl font-semibold text-white">Propriété des contenus</h2>
        <p>
          Les textes de Manchoufouch sont rédigés par la rédaction. Ils ne
          peuvent pas être reproduits intégralement sans autorisation. Les
          marques citées restent la propriété de leurs titulaires. Une fiche
          est une lecture éditoriale, pas un communiqué officiel ni une
          publicité.
        </p>
        <h2 className="pt-2 text-2xl font-semibold text-white">Liens sortants</h2>
        <p>
          Les liens vers d&apos;autres sites s&apos;ouvrent dans un nouvel
          onglet et portent les attributs nofollow, noopener et noreferrer.
          Manchoufouch n&apos;est pas responsable du contenu des sites tiers,
          qui peut changer après la publication de la fiche.
        </p>
        <h2 className="pt-2 text-2xl font-semibold text-white">Données personnelles</h2>
        <p>
          Le traitement des informations de contact est décrit dans la politique
          de confidentialité. Le formulaire de proposition ne stocke rien sur
          nos serveurs : il prépare un message dans votre logiciel de
          messagerie.
        </p>
      </div>
    </article>
  );
}
