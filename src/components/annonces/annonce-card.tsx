import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";

import { CoverImage } from "@/components/media/cover-image";
import { getCategory } from "@/data/annonces";
import type { AnnonceCardModel } from "@/lib/annonces";
import { coverForAnnonce } from "@/lib/covers";
import { formatDate } from "@/lib/format";

export function AnnonceCard({
  annonce,
  featured = false,
}: {
  annonce: AnnonceCardModel;
  featured?: boolean;
}) {
  const cover = coverForAnnonce(annonce.slug, annonce.category);
  const place = annonce.city || annonce.market;

  return (
    <article className="group h-full overflow-hidden rounded-xl border border-white/10 bg-[#111114]">
      <Link href={`/annonce/${annonce.slug}`} className="flex h-full flex-col">
        <div className={featured ? "grid h-full xl:grid-cols-2" : "flex h-full flex-col"}>
          <div className={`relative overflow-hidden ${featured ? "aspect-[4/3] xl:aspect-auto xl:min-h-72" : "aspect-[4/3]"}`}>
            <CoverImage
              src={cover.src}
              alt={cover.alt}
              sizes={featured ? "(min-width: 1280px) 36rem, 100vw" : "(min-width: 1280px) 24rem, (min-width: 640px) 50vw, 100vw"}
              priority={featured}
            />
          </div>
          <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 text-sm text-zinc-400">
              <p className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap">
                <CalendarDays className="size-4" aria-hidden />
                <time dateTime={annonce.publishedAt}>{formatDate(annonce.publishedAt)}</time>
              </p>
              <span className="truncate rounded-full bg-[#7C3AED]/10 px-2.5 py-0.5 text-xs font-medium text-[#DDD6FE]">
                {getCategory(annonce.category)?.shortName ?? annonce.category}
              </span>
            </div>
            <h3 className="line-clamp-2 text-lg font-medium text-white md:text-xl">
              {annonce.headline}
            </h3>
            <p className="line-clamp-2 text-sm leading-6 text-zinc-400">{annonce.excerpt}</p>
            <div className="mt-auto flex items-center justify-between gap-3 pt-2">
              <span className="text-sm text-zinc-300">{place}</span>
              <span className="flex size-9 items-center justify-center rounded-md border border-white/10 text-white transition group-hover:border-[#7C3AED] group-hover:bg-[#7C3AED]">
                <ArrowUpRight className="size-4" aria-hidden />
                <span className="sr-only">Lire {annonce.headline}</span>
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
