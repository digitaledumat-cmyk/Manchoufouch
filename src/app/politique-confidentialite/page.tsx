import type { Metadata } from "next";

import { Breadcrumb } from "@/components/annonces/breadcrumb";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Politique de confidentialité",
    description:
      "Données collectées par Manchoufouch, durée de conservation et droits des personnes. Aucun widget publicitaire de liens.",
    path: "/politique-confidentialite",
  });
}

export default function PrivacyPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumb
        items={[
          { name: "Accueil", href: "/" },
          { name: "Politique de confidentialité" },
        ]}
      />
      <h1 className="mt-6 text-4xl font-semibold text-white">
        Politique de confidentialité
      </h1>
      <div className="mt-8 space-y-5 text-[15px] leading-7 text-zinc-300">
        <p>
          Cette page décrit ce que {SITE_CONFIG.name} fait, et ne fait pas, avec
          les informations liées à la consultation du site et aux propositions
          éditoriales. Contact : {SITE_CONFIG.email}.
        </p>
        <h2 className="pt-2 text-2xl font-semibold text-white">
          Proposition d&apos;annonce
        </h2>
        <p>
          Le formulaire de la page « Soumettre » vérifie les champs dans votre
          navigateur. Tant que vous ne cliquez pas sur l&apos;envoi par e-mail,
          aucune information n&apos;est transmise. Le bouton ouvre ensuite votre
          messagerie avec le texte de la proposition, adressé à{" "}
          {SITE_CONFIG.email}. Le message est alors traité comme un courrier :
          nous le lisons pour décider d&apos;une fiche, demander une précision
          ou répondre par un refus.
        </p>
        <p>
          Nous ne vendons pas ces messages, nous ne les versons pas dans un
          fichier publicitaire, et nous ne les utilisons pas pour fabriquer des
          liens. Un échange terminé sans publication est supprimé de la boîte
          de la rédaction au plus tard douze mois après le dernier message.
        </p>
        <h2 className="pt-2 text-2xl font-semibold text-white">
          Navigation et cookies
        </h2>
        <p>
          Les pages publiques sont des documents statiques. Manchoufouch ne
          dépose pas de cookie publicitaire et n&apos;installe pas de widget de
          suivi à des fins de backlinks. La recherche sur le site filtre les
          fiches déjà affichées : le terme peut apparaître dans l&apos;adresse
          de la page pour que vous puissiez la partager, sans être envoyé à un
          tiers.
        </p>
        <p>
          L&apos;hébergeur peut conserver des journaux techniques (adresse IP,
          heure, URL) le temps nécessaire à la sécurité et au diagnostic. Ces
          journaux ne servent pas à constituer un profil commercial.
        </p>
        <h2 className="pt-2 text-2xl font-semibold text-white">Vos droits</h2>
        <p>
          Vous pouvez demander l&apos;accès aux messages que vous nous avez
          envoyés, leur rectification ou leur suppression, à l&apos;adresse{" "}
          {SITE_CONFIG.email}. Indiquez l&apos;e-mail utilisé pour la
          proposition afin que nous retrouvions le bon échange. Vous pouvez
          aussi saisir l&apos;autorité de protection des données compétente si
          vous estimez que votre demande n&apos;est pas traitée.
        </p>
        <h2 className="pt-2 text-2xl font-semibold text-white">
          Liens vers d&apos;autres sites
        </h2>
        <p>
          Les fiches citent des sites tiers. Leur politique de confidentialité
          leur appartient. L&apos;attribut nofollow de nos liens ne change rien
          à la façon dont ces sites traitent votre visite une fois que vous
          avez quitté Manchoufouch.
        </p>
      </div>
    </article>
  );
}
