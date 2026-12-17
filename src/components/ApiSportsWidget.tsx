"use client";

import { createElement, useEffect } from "react";
import Link from "next/link";
import Script from "next/script";

const WIDGET_SRC = "https://widgets.api-sports.io/3.1.0/widgets.js";

function widget(props: Record<string, string>) {
  return createElement("api-sports-widget", props);
}

function bootWidgets() {
  const pending = document.querySelector(
    "api-sports-widget[data-type='games']:not(.initialized)",
  );
  if (!pending) return;
  document.dispatchEvent(new Event("DOMContentLoaded", { bubbles: true }));
}

export function ApiSportsWidget() {
  const apiKey = process.env.NEXT_PUBLIC_FOOTBALL_WIDGET_KEY?.trim() ?? "";

  useEffect(() => {
    if (!apiKey) return;
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${WIDGET_SRC}"]`);
    if (existing?.dataset.ready === "true") bootWidgets();
  }, [apiKey]);

  return (
    <section aria-labelledby="matchs-direct" className="pb-16">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="matchs-direct" className="text-2xl font-semibold text-white sm:text-3xl">
            Matchs en direct
          </h2>
          <p className="mt-2 max-w-2xl text-base text-zinc-400">
            Les rencontres suivies en direct, à l&apos;heure de Casablanca.
          </p>
        </div>
        <Link href="/les-matchs-d-aujourdhui" className="text-sm font-medium text-[#C4B5FD] hover:text-white">
          Voir tous les matchs d&apos;aujourd&apos;hui →
        </Link>
      </div>
      <div className="mt-6 min-h-[420px] overflow-hidden rounded-lg border border-white/10 bg-[#111114] p-3 sm:p-4">
        {apiKey ? (
          <>
            {widget({ "data-type": "games", "data-tab": "live" })}
            {widget({
              "data-type": "config",
              "data-key": apiKey,
              "data-sport": "football",
              "data-lang": "fr",
              "data-theme": "dark",
              "data-timezone": "Africa/Casablanca",
              "data-show-logos": "true",
              "data-show-errors": "false",
            })}
            <Script
              src={WIDGET_SRC}
              strategy="lazyOnload"
              onLoad={() => {
                const script = document.querySelector<HTMLScriptElement>(`script[src="${WIDGET_SRC}"]`);
                if (script) script.dataset.ready = "true";
                bootWidgets();
              }}
            />
          </>
        ) : (
          <p className="text-sm leading-6 text-zinc-400">
            Le widget s’affiche lorsque la clé publique du widget est configurée.
            Le programme filtré reste disponible sur la page des matchs.
          </p>
        )}
      </div>
    </section>
  );
}
