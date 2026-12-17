import type { Metadata } from "next";

import { Breadcrumb } from "@/components/annonces/breadcrumb";
import { CoverImage } from "@/components/media/cover-image";
import { JsonLd } from "@/components/seo/json-ld";
import { TvBoard } from "@/components/tools/tv-board";
import { SERVICE_COVERS } from "@/lib/covers";
import { getTvPrograms } from "@/lib/providers/tv";
import { buildMetadata } from "@/lib/seo/metadata";
import { toolPageJsonLd } from "@/lib/seo/tool-jsonld";

export const revalidate = 21600;

const PATH = "/programme-tv-maroc";
const TITLE = "Programme TV Maroc : chaînes et émissions du jour";
const DESCRIPTION =
  "Programme TV au Maroc : Al Aoula, 2M, Arryadia et les chaînes cinéma ou sport. Grille du jour filtrée par chaîne et par créneau, heure de Casablanca.";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    keywords: ["programme TV Maroc", "grille TV aujourd'hui", "programme 2M", "programme Al Aoula"],
  });
}

export default async function ProgrammeTvPage() {
  const { programs, source, now } = await getTvPrograms();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <JsonLd
        data={toolPageJsonLd({
          path: PATH,
          name: "Programme TV Maroc : Grille des Chaînes et Émissions du Jour",
          description: DESCRIPTION,
        })}
      />
      <Breadcrumb
        items={[
          { name: "Accueil", href: "/" },
          { name: "Programme TV" },
        ]}
      />
      <p className="mt-6 text-sm text-zinc-400">Services</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold text-white">
        Programme TV Maroc : Grille des Chaînes et Émissions du Jour
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-300">
        La grille du jour pour les chaînes marocaines et une sélection
        internationale, du matin à la première partie de soirée. Mise à jour
        toutes les 6 heures.
      </p>
      <div className="relative mt-8 aspect-[16/7] overflow-hidden rounded-lg border border-white/10">
        <CoverImage
          src={SERVICE_COVERS.tv.src}
          alt={SERVICE_COVERS.tv.alt}
          sizes="(min-width: 1280px) 1100px, 100vw"
          priority
        />
      </div>

      <aside className="mt-6 rounded-2xl border border-white/10 bg-[#111114] p-4 text-sm leading-6 text-zinc-300">
        {source === "xmltv"
          ? "Grille lue dans le flux XMLTV, limitée aux chaînes marocaines et francophones, heure de Casablanca."
          : source === "tvmaze"
            ? "Le flux XMLTV n’a pas répondu. Grille de repli TVMaze pour les chaînes francophones du jour."
            : "Aucun flux TV n’a répondu. La grille ci-dessous est un exemple local, pas le conducteur officiel."}
      </aside>

      <div className="mt-8 max-w-3xl space-y-4 text-[15px] leading-7 text-zinc-300">
        <p>
          Le programme TV au Maroc se lit mieux par créneau que par une liste
          unique de plusieurs centaines de lignes. Le matin rassemble les
          journaux et les magazines, d’Al Aoula à Tamazight TV. L’après-midi
          laisse place aux documentaires, aux séries et aux avant-matchs
          d’Arryadia. La soirée, ou prime time, concentre le journal de 20
          heures, le film et les directs sportifs. Une même chaîne change
          complètement de promesse entre 8 heures et 21 heures : filtrer par
          créneau évite de confondre une rediffusion de l’après-midi avec la
          séance du soir.
        </p>
        <p>
          La grille mêle les chaînes de la TNT marocaine et quelques antennes
          cinéma ou sport suivies dans les foyers. Les horaires sont ceux de
          Casablanca. Choisir 2M, Arryadia ou une chaîne cinéma réduit la page
          à ce que l’on peut vraiment regarder. Le rafraîchissement, toutes les
          six heures, suit le rythme d’une journée de programmes sans prétendre
          remplacer le conducteur interne d’une régie. Quand une émission est
          décalée pour un événement, c’est la chaîne qui fait foi. Le filtre
          par chaîne et par créneau — matin, après-midi, soirée — sert à
          composer une soirée sans parcourir toute la TNT.
        </p>
      </div>

      <div className="mt-12">
        <TvBoard programs={programs} now={now} />
      </div>
    </div>
  );
}
