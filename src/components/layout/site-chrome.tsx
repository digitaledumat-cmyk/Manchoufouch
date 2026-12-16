"use client";

import { usePathname } from "next/navigation";

import { SearchProvider } from "@/components/search/search-provider";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import type { NavItem } from "@/components/layout/nav";

export function SiteChrome({
  children,
  nav,
}: {
  children: React.ReactNode;
  nav: NavItem[];
}) {
  const pathname = usePathname();
  const isPrivate = /^\/(dashboard|admin|auth)(\/|$)/.test(pathname);

  if (isPrivate) {
    return <main className="flex-1">{children}</main>;
  }

  return (
    <SearchProvider>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black"
      >
        Aller au contenu
      </a>
      <SiteHeader nav={nav} />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <SiteFooter nav={nav} />
    </SearchProvider>
  );
}
