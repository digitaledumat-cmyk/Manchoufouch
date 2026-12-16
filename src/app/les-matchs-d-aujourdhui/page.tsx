import type { Metadata } from "next";

import { Breadcrumb } from "@/components/annonces/breadcrumb";
import { JsonLd } from "@/components/seo/json-ld";
import { FootballWidget } from "@/components/tools/football-widget";
import { MatchBoard } from "@/components/tools/match-board";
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
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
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
      <p className="mt-6 text-sm font-medium text-[#F59E0B]">Services & outils</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold text-white sm:text-5xl">
        Les Matchs d&apos;Aujourd&apos;hui : Programme, Horaires et Compétitions
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-300">
        Le programme de la journée, converti à l’heure de Casablanca, avec le
        statut de chaque rencontre. La page est recalculée toutes les heures.
      </p>

      <aside className="mt-6 rounded-2xl border border-white/10 bg-[#111114] p-4 text-sm leading-6 text-zinc-300">
        {source === "fallback"
          ? "Le flux des rencontres n’est pas connecté. Le programme ci-dessous est un exemple structuré pour la journée en cours, pas le calendrier officiel des compétitions."
          : matches.length
            ? "Programme issu du flux configuré, limité aux coups d’envoi datés d’aujourd’hui à Casablanca."
            : "Le flux répond, et aucune rencontre suivie n’est datée d’aujourd’hui."}
      </aside>

      <div className="mt-8 max-w-3xl space-y-4 text-[15px] leading-7 text-zinc-300">
        <p>
          Suivre les matchs d’aujourd’hui demande moins une liste interminable
          qu’une heure fiable et un statut clair. Une affiche de Botola Pro ne
          se lit pas à la même heure qu’un choc de Premier League ou un match
          international : le coup d’envoi annoncé en Europe doit être traduit
          pour le Maroc. Cette page affiche donc chaque horaire dans le fuseau
          Africa/Casablanca, puis classe la rencontre en trois états. À venir
          signifie que le coup d’envoi n’a pas sonné. En direct couvre les deux
          heures qui suivent ce coup d’envoi, le temps d’un match et de ses
          arrêts. Terminé vient ensuite, sans inventer un score que la source
          n’a pas fourni.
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

      <div className="mt-12">
        <MatchBoard matches={matches} />
      </div>
    </div>
  );
}
