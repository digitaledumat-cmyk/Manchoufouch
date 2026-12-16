import Link from "next/link";
import {
  BedDouble,
  Camera,
  Coffee,
  Leaf,
  PenLine,
  Radar,
  Sparkles,
  Store,
  Wallet,
  Bot,
  type LucideIcon,
} from "lucide-react";

import type { AnnonceIcon, CategorySlug } from "@/data/annonces";
import { categoryName } from "@/data/annonces";
import type { AnnonceCardModel } from "@/lib/annonces";
import { formatDate } from "@/lib/format";

const ICONS: Record<AnnonceIcon, LucideIcon> = {
  wallet: Wallet,
  bed: BedDouble,
  store: Store,
  instagram: Camera,
  coffee: Coffee,
  leaf: Leaf,
  spark: Sparkles,
  bot: Bot,
  pen: PenLine,
  radar: Radar,
};

const ACCENTS: Record<CategorySlug, string> = {
  "nouveaux-sites-web": "from-[#7C3AED]/30 to-transparent",
  "comptes-instagram-marques": "from-[#F59E0B]/25 to-transparent",
  "nouveautes-seo-digital": "from-[#7C3AED]/20 to-[#F59E0B]/10",
  "outils-ressources": "from-white/15 to-transparent",
};

export function AnnonceCard({ annonce }: { annonce: AnnonceCardModel }) {
  const Icon = ICONS[annonce.icon];

  return (
    <Link
      href={`/annonce/${annonce.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#111114] p-5 transition duration-200 hover:border-[#7C3AED]/60 hover:bg-[#14141a]"
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`relative flex size-14 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${ACCENTS[annonce.category]}`}
        >
          <Icon className="size-6 text-white" aria-hidden />
        </div>
        <div className="flex flex-wrap justify-end gap-1.5">
          {annonce.isNew ? (
            <span className="rounded-full bg-[#F59E0B] px-2 py-0.5 text-[11px] font-semibold text-black">
              Nouveau
            </span>
          ) : null}
          {annonce.featured ? (
            <span className="rounded-full border border-[#F59E0B]/40 bg-[#F59E0B]/15 px-2 py-0.5 text-[11px] font-semibold text-[#F59E0B]">
              À la une
            </span>
          ) : null}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400">
        <span className="rounded-full border border-[#7C3AED]/30 bg-[#7C3AED]/10 px-2 py-0.5 font-medium text-[#DDD6FE]">
          {categoryName(annonce.category)}
        </span>
        <time dateTime={annonce.publishedAt}>
          {formatDate(annonce.publishedAt)}
        </time>
      </div>

      <h3 className="mt-3 text-lg font-semibold text-white group-hover:text-[#DDD6FE]">
        {annonce.headline}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-400">
        {annonce.excerpt}
      </p>

      <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-xs">
        <div>
          <dt className="text-zinc-500">Niche</dt>
          <dd className="mt-1 line-clamp-2 font-medium text-zinc-200">
            {annonce.niche}
          </dd>
        </div>
        <div>
          <dt className="text-zinc-500">Statut</dt>
          <dd className="mt-1 line-clamp-2 font-medium text-zinc-200">
            {annonce.status}
          </dd>
        </div>
        <div>
          <dt className="text-zinc-500">Lancement</dt>
          <dd className="mt-1 font-medium text-zinc-200">
            <time dateTime={annonce.launchDate}>
              {formatDate(annonce.launchDate)}
            </time>
          </dd>
        </div>
      </dl>

      <span className="mt-4 text-sm font-medium text-[#C4B5FD]">
        Voir la fiche
      </span>
    </Link>
  );
}
