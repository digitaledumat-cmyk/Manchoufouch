import type { Metadata } from "next";

import { Breadcrumb } from "@/components/annonces/breadcrumb";
import { CoverImage } from "@/components/media/cover-image";
import { JsonLd } from "@/components/seo/json-ld";
import { FootballWidget } from "@/components/tools/football-widget";
import { MatchBoard } from "@/components/tools/match-board";
import { SERVICE_COVERS } from "@/lib/covers";
import { getMatches } from "@/lib/providers/matchs";
import { buildMetadata } from "@/lib/seo/metadata";
import { toolPageJsonLd } from "@/lib/seo/tool-jsonld";

export const revalidate = 3600;

const PATH = "/les-matchs-d-aujourdhui";
const TITLE = "Les matchs d'aujourd'hui : horaires et compétitions";
const DESCRIPTION =
  "Les matchs d'aujourd'hui : Botola Pro, Champions League, La Liga, Premier League et rencontres internationales, avec horaires au Maroc et statut en direct.";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    keywords: ["les matchs d'aujourd'hui", "programme foot", "Botola aujourd'hui", "horaires matchs Maroc"],
  });
}

export default async function MatchsPage() {
  const { matches, source } = await getMatches();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <JsonLd
        data={toolPageJsonLd({
          path: PATH,
          name: "Les Matchs d'Aujourd'hui : Programme, Horaires et Compétitions",
          description: DESCRIPTION,
        })}
      />
      <Breadcrumb
        items={[
          { name: "Accueil", href: "/" },
          { name: "Matchs d'aujourd'hui" },
        ]}
      />
      <p className="mt-6 text-sm text-zinc-400">Services</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold text-white">
        Les Matchs d&apos;Aujourd&apos;hui : Programme, Horaires et Compétitions
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-300">
        Le programme de la journée, converti à l’heure de Casablanca, avec le
        statut de chaque rencontre. La page est recalculée toutes les heures.
      </p>
      <div className="relative mt-8 aspect-[16/7] overflow-hidden rounded-lg border border-white/10">
        <CoverImage
          src={SERVICE_COVERS.matchs.src}
          alt={SERVICE_COVERS.matchs.alt}
          sizes="(min-width: 1280px) 1100px, 100vw"
          priority
        />
      </div>

      <aside className="mt-6 rounded-2xl border border-white/10 bg-[#111114] p-4 text-sm leading-6 text-zinc-300">
        {source === "api"
          ? "Programme réel du jour : grands championnats et coupes d’Europe et du Royaume-Uni, compétitions arabes et africaines suivies au Maroc. Les divisions inférieures et les pays peu suivis ne sont pas affichés."
          : matches.length
            ? "La clé API n’est pas configurée. Le tableau ci-dessous est un exemple local, pas le calendrier du jour."
            : "Le calendrier réel n’a pas pu être chargé. Aucun match d’exemple n’est affiché."}
      </aside>

      <div className="mt-8">
        <MatchBoard matches={matches} />
      </div>

      <div className="mt-8 max-w-3xl space-y-4 text-[15px] leading-7 text-zinc-300">
        <p>
          Suivre les matchs d’aujourd’hui demande moins une liste interminable
          qu’une heure fiable et un statut clair. Une affiche de Botola Pro ne
          se lit pas à la même heure qu’un choc de Premier League ou un match
          international : le coup d’envoi annoncé en Europe doit être traduit
          pour le Maroc. Cette page affiche donc chaque horaire dans le fuseau
          Africa/Casablanca, et reprend le statut du flux : à venir, en direct,
          terminé ou reporté. Le statut en direct correspond à une rencontre
          réellement en cours, pas à une fenêtre horaire estimée. Aucun score
          n’est inventé quand la source ne le donne pas.
        </p>
        <p>
          Le filtre par compétition isole la Botola, la Champions League, La
          Liga, la Premier League ou une rencontre internationale quand la
          journée en empile plusieurs. S’il n’y a rien au programme, la page le
          dit plutôt que de recycler les matchs d’hier. Le rafraîchissement
          automatique, toutes les heures, met à jour les statuts sans demander
          au lecteur de recharger une application. Ce n’est ni un pronostic ni
          une cote : seulement le déroulé de la journée, pour savoir quoi
          regarder et à quelle heure.
        </p>
      </div>

      <div className="mt-10">
        <FootballWidget />
      </div>


    </div>
  );
}
