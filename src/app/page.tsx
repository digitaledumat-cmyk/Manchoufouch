import type { Metadata } from "next";
import Link from "next/link";

import { AnnonceCard } from "@/components/annonces/annonce-card";
import { AnnonceExplorer } from "@/components/annonces/annonce-explorer";
import { JsonLd } from "@/components/seo/json-ld";
import { ANNONCES, CATEGORIES } from "@/data/annonces";
import { toCard } from "@/lib/annonces";
import { websiteJsonLd } from "@/lib/seo/editorial-jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";
import { SERVICE_LINKS } from "@/lib/tools";

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: SITE_CONFIG.seoTitle,
    description: SITE_CONFIG.description,
    path: "/",
  });
}

export default function HomePage() {
  const cards = [...ANNONCES]
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))
    .map(toCard);

  const featured = [...ANNONCES]
    .filter((annonce) => annonce.featured || annonce.isNew)
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return a.publishedAt < b.publishedAt ? 1 : -1;
    })
    .slice(0, 3)
    .map(toCard);

  const navCategories = CATEGORIES.map((category) => ({
    slug: category.slug,
    name: category.name,
    shortName: category.shortName,
  }));

  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <section className="relative overflow-hidden py-16 sm:py-24">
          <div
            className="pointer-events-none absolute -top-24 right-0 size-72 rounded-full bg-[#7C3AED]/20 blur-3xl"
            aria-hidden
          />
          <p className="text-sm font-medium tracking-wide text-[#F59E0B]">
            manchoufouch.ma
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold text-white sm:text-6xl">
            Les annonces digitales qui méritent d&apos;être lues
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
            Manchoufouch repère les nouveaux sites web, les marques émergentes,
            les comptes Instagram et les nouveautés SEO, au Maroc et à
            l&apos;international. Chaque fiche est rédigée, datée et publiée
            sans échange de lien.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#annonces"
              className="rounded-full bg-[#7C3AED] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#6D28D9]"
            >
              Voir les annonces
            </a>
            <Link
              href="/soumettre"
              className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white hover:border-white/30"
            >
              Soumettre une annonce
            </Link>
          </div>
        </section>

        <section aria-labelledby="services-outils" className="pb-16">
          <h2 id="services-outils" className="text-2xl font-semibold text-white sm:text-3xl">
            Services & outils
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">
            Trois pages indépendantes, mises à jour automatiquement : pharmacies
            de garde, matchs du jour et programme TV.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {SERVICE_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl border border-white/10 bg-[#111114] p-5 transition hover:border-[#7C3AED]/60"
              >
                <p className="text-xs font-medium text-[#F59E0B]">Accès rapide</p>
                <h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{item.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section id="a-la-une" className="scroll-mt-24 pb-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-white sm:text-3xl">
                À la une
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Nouveautés de la semaine et fiches que la rédaction met en avant.
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {featured.map((annonce) => (
              <AnnonceCard key={annonce.slug} annonce={annonce} />
            ))}
          </div>
        </section>

        <div className="pb-16">
          <AnnonceExplorer
            annonces={cards}
            categories={navCategories}
            heading="Dernières annonces digitales"
            intro="Filtrez par rubrique ou tapez un titre, une catégorie, un tag. Le tri se fait immédiatement, sans recharger la page."
          />
        </div>

        <section className="border-t border-white/10 py-16">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Comment la curation fonctionne
          </h2>
          <div className="mt-6 max-w-3xl space-y-4 text-[15px] leading-7 text-zinc-300">
            <p>
              Manchoufouch n&apos;est plus un support de liens. C&apos;est une
              rédaction qui choisit des sujets digitaux et les raconte pour
              qu&apos;un lecteur comprenne le projet sans devoir croire un
              slogan. Quatre questions précèdent toute publication. Le sujet
              existe-t-il vraiment, avec une URL, un compte ou une source
              publique ? Apporte-t-il quelque chose à une personne qui travaille
              au Maroc ou qui suit le digital francophone ? Peut-on dire à qui
              il s&apos;adresse, et ce qu&apos;il ne fait pas ? Les renvois
              vers l&apos;extérieur sont-ils utiles, et donc marqués en
              nofollow, sans texte caché autour ?
            </p>
            <p>
              Une fiche peut décrire un site en bêta, une marque dont le compte
              Instagram précède la boutique, une évolution de la recherche, ou
              un outil qui aide à préparer une page. Elle est datée, signée par
              la rédaction, et toujours structurée de la même façon :
              présentation, points forts, cible, lecture SEO. Nous ne publions
              pas de note sur cinq, parce qu&apos;une étoile inventée n&apos;aide
              ni le lecteur ni les moteurs.
            </p>
            <p>
              Les propositions passent par le formulaire. Elles ne sont jamais
              mises en ligne automatiquement. La rédaction peut refuser un sujet
              trop vague, une demande de lien payant, ou un texte déjà publié
              ailleurs. Quand un fait change, la date de mise à jour de la fiche
              change aussi. Le plan du site et les pages de rubrique sont
              produits à partir de cette même base, pour que le crawl voie
              exactement les URL publiques : en minuscules, avec des tirets,
              sans extension.
            </p>
            <p>
              <Link href="/a-propos" className="text-[#C4B5FD] hover:text-white">
                Lire la ligne éditoriale complète
              </Link>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
