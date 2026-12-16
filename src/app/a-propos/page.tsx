import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumb } from "@/components/annonces/breadcrumb";
import { buildMetadata } from "@/lib/seo/metadata";

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Ligne éditoriale",
    description:
      "Critères de sélection de Manchoufouch : indépendance, fiches sourcées, refus des liens sponsorisés et des textes masqués.",
    path: "/a-propos",
  });
}

export default function AboutPage() {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumb
        items={[
          { name: "Accueil", href: "/" },
          { name: "À propos" },
        ]}
      />
      <h1 className="mt-6 text-4xl font-semibold text-white sm:text-5xl">
        Ligne éditoriale et critères de sélection
      </h1>
      <div className="mt-8 space-y-5 text-[15px] leading-7 text-zinc-300">
        <p>
          Manchoufouch publie des annonces digitales. Le site présente des
          projets, des marques et des évolutions du métier, pour un lecteur qui
          veut comprendre ce qui se lance au Maroc et au-delà. Il ne vend pas
          de popularité, ne place pas de lien caché, et ne monétise pas une
          position dans une liste.
        </p>
        <h2 className="pt-4 text-2xl font-semibold text-white">Ce que nous retenons</h2>
        <p>
          Un sujet entre dans une des quatre rubriques : nouveau site ou SaaS,
          compte Instagram et marque émergente, nouveauté SEO ou tendance
          digitale, outil ou ressource. Il doit être identifiable. Une URL, un
          compte public ou une documentation officielle permet à la rédaction
          de vérifier qu&apos;il ne s&apos;agit pas d&apos;une simple intention.
        </p>
        <p>
          Nous cherchons une offre lisible et une cible nommée. Un site qui
          promet « le meilleur du digital » sans dire ce qu&apos;il fait, pour
          qui, et dans quelle ville, ne passe pas. Une marque dont le compte ne
          montre que des visuels sans produit, sans lieu et sans suite possible,
          non plus. Une tendance n&apos;est retenue que si elle change une
          décision concrète : réécrire une page, séparer deux langues, arrêter
          une série de textes dupliqués.
        </p>
        <h2 className="pt-4 text-2xl font-semibold text-white">Ce que nous refusons</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Les échanges de liens, les widgets de backlinks et les ancres imposées.</li>
          <li>Les textes fournis clés en main, surtout s&apos;ils sont déjà publiés ailleurs.</li>
          <li>Les promesses de position, de trafic ou de note sur cinq.</li>
          <li>Les pages qui se déclarent leader d&apos;une ville sans preuve.</li>
          <li>Les outils dont le seul argument est de produire des liens ou des textes automatiques non relus.</li>
        </ul>
        <h2 className="pt-4 text-2xl font-semibold text-white">Comment une fiche est écrite</h2>
        <p>
          La rédaction reformule. La structure est stable : présentation, points
          forts, cible et niche, analyse SEO ou digitale, puis les liens utiles
          au lecteur. Ces liens portent l&apos;attribut nofollow. Ils
          n&apos;envoient pas de signal de popularité en échange d&apos;une
          publication. Une fiche est datée. Si le positionnement change, la date
          de mise à jour change avec elle.
        </p>
        <p>
          Les propositions se font via la{" "}
          <Link href="/soumettre" className="text-[#C4B5FD] hover:text-white">
            page de soumission
          </Link>
          . L&apos;envoi ouvre un e-mail. Il ne crée pas une page. Personne ne
          peut acheter une place dans « À la une ».
        </p>
        <h2 className="pt-4 text-2xl font-semibold text-white">Indépendance</h2>
        <p>
          Être cité n&apos;est pas un partenariat. Une fiche peut souligner une
          limite, une bêta étroite, ou un discours encore fragile. Nous
          corrigeons une erreur factuelle signalée à la rédaction. Nous ne
          corrigeons pas un adjectif pour faire plaisir. Le lecteur doit pouvoir
          distinguer ce que le projet affirme et ce que Manchoufouch en retient.
        </p>
      </div>
    </article>
  );
}
