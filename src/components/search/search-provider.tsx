"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import { usePathname, useRouter } from "next/navigation";

const QUERY_EVENT = "manchoufouch-query";

function subscribe(onStoreChange: () => void) {
  window.addEventListener(QUERY_EVENT, onStoreChange);
  window.addEventListener("popstate", onStoreChange);
  return () => {
    window.removeEventListener(QUERY_EVENT, onStoreChange);
    window.removeEventListener("popstate", onStoreChange);
  };
}

function readQuery() {
  return new URLSearchParams(window.location.search).get("q") ?? "";
}

type SearchContextValue = {
  query: string;
  setQuery: (value: string) => void;
};

const SearchContext = createContext<SearchContextValue | null>(null);

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const query = useSyncExternalStore(subscribe, readQuery, () => "");
  const redirectTimer = useRef<number | null>(null);

  const setQuery = useCallback(
    (value: string) => {
      const url = new URL(window.location.href);
      if (value.trim()) url.searchParams.set("q", value);
      else url.searchParams.delete("q");
      window.history.replaceState(null, "", `${url.pathname}${url.search}`);
      window.dispatchEvent(new Event(QUERY_EVENT));

      const onExplorer =
        pathname === "/" || pathname.startsWith("/categorie/");
      if (onExplorer) return;

      if (redirectTimer.current) window.clearTimeout(redirectTimer.current);
      redirectTimer.current = window.setTimeout(() => {
        const params = new URLSearchParams();
        if (value.trim()) params.set("q", value);
        const search = params.toString();
        router.push(search ? `/?${search}` : "/");
      }, 280);
    },
    [pathname, router],
  );

  const value = useMemo(() => ({ query, setQuery }), [query, setQuery]);

  return (
    <SearchContext.Provider value={value}>{children}</SearchContext.Provider>
  );
}

export function useSiteSearch() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSiteSearch must be used within SearchProvider");
  }
  return context;
}
