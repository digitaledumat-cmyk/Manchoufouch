"use client";

import { createElement, useEffect } from "react";

const WIDGET_SRC = "https://widgets.api-sports.io/3.1.0/widgets.js";

function widget(props: Record<string, string>) {
  return createElement("api-sports-widget", props);
}

export function FootballWidget() {
  const apiKey = process.env.NEXT_PUBLIC_FOOTBALL_WIDGET_KEY?.trim() ?? "";

  useEffect(() => {
    if (!apiKey) return;
    const boot = () => {
      const pending = document.querySelector(
        "api-sports-widget[data-type='leagues']:not(.initialized)",
      );
      if (!pending) return;
      document.dispatchEvent(new Event("DOMContentLoaded", { bubbles: true }));
    };

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${WIDGET_SRC}"]`,
    );
    if (existing) {
      if (existing.dataset.ready === "true") boot();
      else existing.addEventListener("load", boot, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.type = "module";
    script.src = WIDGET_SRC;
    script.crossOrigin = "anonymous";
    script.onload = () => {
      script.dataset.ready = "true";
      boot();
    };
    document.body.appendChild(script);
  }, [apiKey]);

  return (
    <section aria-labelledby="competitions-widget">
      <h2 id="competitions-widget" className="text-2xl font-semibold text-white">
        Compétitions
      </h2>
      <p className="mt-2 text-sm text-zinc-400">
        Ligues par pays, logos inclus, horaires en heure de Casablanca.
      </p>
      <div className="mt-5 rounded-2xl border border-white/10 bg-[#111114] p-2 sm:p-4">
        {apiKey ? (
          <>
            {widget({ "data-type": "leagues" })}
            {widget({
              "data-type": "config",
              "data-key": apiKey,
              "data-sport": "football",
              "data-lang": "fr",
              "data-theme": "dark",
              "data-timezone": "Africa/Casablanca",
              "data-show-logos": "true",
              "data-show-errors": "true",
            })}
          </>
        ) : (
          <p className="p-3 text-sm text-zinc-400">
            Configurez `NEXT_PUBLIC_FOOTBALL_WIDGET_KEY` pour afficher le widget.
          </p>
        )}
      </div>
    </section>
  );
}
