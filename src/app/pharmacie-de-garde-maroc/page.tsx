import type { Metadata } from "next";

import { Breadcrumb } from "@/components/annonces/breadcrumb";
import { CoverImage } from "@/components/media/cover-image";
import { JsonLd } from "@/components/seo/json-ld";
import { PharmacyBoard } from "@/components/tools/pharmacy-board";
import { SERVICE_COVERS } from "@/lib/covers";
import { getPharmacies } from "@/lib/providers/pharmacies";
import { buildMetadata } from "@/lib/seo/metadata";
import { toolPageJsonLd } from "@/lib/seo/tool-jsonld";

export const revalidate = 86400;

const PATH = "/pharmacie-de-garde-maroc";
const TITLE = "Pharmacie de garde Maroc : liste par ville";
const DESCRIPTION =
  "Pharmacie de garde au Maroc, de jour ou de nuit : Casablanca, Rabat, Marrakech, Tanger, Fès, Agadir, Meknès et Oujda. Vérifiez par téléphone avant de vous déplacer.";

const FAQS = [
  {
    question: "Quelle différence entre une garde de jour et une garde de nuit ?",
    answer:
      "La garde de jour couvre en pratique la journée, souvent jusqu’en début de soirée, y compris le dimanche et les jours fériés. La garde de nuit prend le relais jusqu’au matin. Les horaires précis changent selon la ville et la veille de fête : seul l’appel à l’officine les confirme.",
  },
  {
    question: "Comment savoir si une pharmacie est vraiment de garde ?",
    answer:
      "La liste indique une ville, un quartier, un type de garde et un téléphone. Appelez ce numéro avant de partir. Une officine peut avoir échangé son tour, fermer son guichet plus tôt, ou ne pas avoir le médicament recherché.",
  },
  {
    question: "Que faire en cas d’urgence médicale ?",
    answer:
      "Une pharmacie de garde ne remplace pas les secours. En cas d’urgence, contactez le 15 (SAMU) ou le 19. Utilisez la liste pour un besoin pharmaceutique, après avoir confirmé l’ouverture.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    keywords: ["pharmacie de garde Maroc", "pharmacie de garde nuit", "pharmacie de garde Casablanca"],
  });
}

export default async function PharmacieDeGardePage() {
  const { pharmacies, source } = await getPharmacies();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <JsonLd
        data={toolPageJsonLd({
          path: PATH,
          name: "Pharmacie de Garde au Maroc : Liste par Ville (Jour & Nuit)",
          description: DESCRIPTION,
          faqs: FAQS,
        })}
      />
      <Breadcrumb
        items={[
          { name: "Accueil", href: "/" },
          { name: "Pharmacie de garde" },
        ]}
      />
      <p className="mt-6 text-sm text-zinc-400">Services</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold text-white">
        Pharmacie de Garde au Maroc : Liste par Ville (Jour & Nuit)
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-300">
        Retrouvez une officine de garde dans les grandes villes du Royaume, de
        jour comme de nuit. La page est recalculée toutes les 24 heures.
      </p>
      <div className="relative mt-8 aspect-[16/7] overflow-hidden rounded-lg border border-white/10">
        <CoverImage
          src={SERVICE_COVERS.pharmacie.src}
          alt={SERVICE_COVERS.pharmacie.alt}
          sizes="(min-width: 1280px) 1100px, 100vw"
          priority
        />
      </div>

      <aside className="mt-6 rounded-lg border border-[#F59E0B]/30 bg-[#111114] p-4 text-sm leading-6 text-zinc-200">
        {source === "fallback"
          ? "Liste indicative : le flux officiel n’est pas connecté. Ces fiches décrivent un tour de garde type par grande ville. Appelez toujours la pharmacie avant de vous déplacer."
          : "Données issues du flux configuré, mises à jour au plus toutes les 24 heures. Confirmez l’ouverture par téléphone avant de vous déplacer."}
      </aside>

      <div className="mt-8 max-w-3xl space-y-4 text-[15px] leading-7 text-zinc-300">
        <p>
          Au Maroc, la garde pharmaceutique repose sur un tour de rôle organisé
          localement. La garde de jour couvre en général la journée, souvent de
          9 heures à 21 heures, y compris le dimanche et les jours fériés, quand
          les officines du quartier sont fermées. La garde de nuit prend le
          relais jusqu’au matin. Elle se fait parfois derrière un guichet ou
          une sonnette, pas derrière une porte grande ouverte. Ces bornes ne
          sont pas les mêmes à Casablanca, à Fès ou à Agadir, et elles bougent
          les veilles de fête. Une pharmacie affichée de jour n’est donc pas
          ouverte à 23 heures, et une garde de nuit peut ne commencer qu’après
          la fermeture du dernier commerce.
        </p>
        <p>
          Cette page range les officines par ville, par quartier et par type de
          garde. Le filtre sert quand on cherche depuis un taxi ou un domicile :
          une seule ville, seulement la nuit, ou le nom d’un quartier. Le
          numéro sert à vérifier deux choses avant le trajet : que l’officine
          est bien de garde ce soir-là, et qu’elle peut délivrer le médicament.
          Une liste, même fraîche de quelques heures, ne remplace pas cet appel.
          En cas d’urgence médicale, le 15 (SAMU) et le 19 passent avant la
          recherche d’une pharmacie.
        </p>
      </div>

      <div className="mt-12">
        <PharmacyBoard pharmacies={pharmacies} />
      </div>

      <section className="mt-14 max-w-3xl" aria-labelledby="faq-pharmacie">
        <h2 id="faq-pharmacie" className="text-2xl font-semibold text-white">
          Questions fréquentes
        </h2>
        <div className="mt-6 space-y-6">
          {FAQS.map((faq) => (
            <article key={faq.question}>
              <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
              <p className="mt-2 text-[15px] leading-7 text-zinc-300">{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
