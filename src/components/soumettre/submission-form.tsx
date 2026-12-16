"use client";

import { useState } from "react";

import type { CategorySlug } from "@/data/annonces";
import type { NavItem } from "@/components/layout/nav";
import { SITE_CONFIG } from "@/lib/seo/site";

type FormState = {
  kind: string;
  name: string;
  url: string;
  category: CategorySlug | "";
  email: string;
  market: string;
  pitch: string;
  consent: boolean;
};

const INITIAL: FormState = {
  kind: "site",
  name: "",
  url: "",
  category: "",
  email: "",
  market: "",
  pitch: "",
  consent: false,
};

type Errors = Partial<Record<keyof FormState, string>>;

function validate(values: FormState): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Indiquez le nom du site, de la marque ou du sujet.";
  }
  try {
    const url = new URL(values.url.trim());
    if (!["http:", "https:"].includes(url.protocol)) {
      errors.url = "L'adresse doit commencer par https://.";
    }
  } catch {
    errors.url = "Indiquez une URL complète, par exemple https://exemple.ma.";
  }
  if (!values.category) errors.category = "Choisissez une rubrique.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Indiquez un e-mail de contact valide.";
  }
  if (values.market.trim().length < 2) {
    errors.market = "Précisez le marché ou la ville principale.";
  }
  if (values.pitch.trim().length < 80) {
    errors.pitch = "Décrivez le projet en au moins 80 caractères.";
  }
  if (!values.consent) {
    errors.consent = "Confirmez que la proposition respecte les critères.";
  }
  return errors;
}

export function SubmissionForm({ categories }: { categories: NavItem[] }) {
  const [values, setValues] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [mailto, setMailto] = useState<string | null>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setMailto(null);
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setMailto(null);
      return;
    }

    const category = categories.find((item) => item.slug === values.category);
    const body = [
      `Type : ${values.kind}`,
      `Nom : ${values.name.trim()}`,
      `URL : ${values.url.trim()}`,
      `Rubrique : ${category?.name ?? values.category}`,
      `Marché : ${values.market.trim()}`,
      `Contact : ${values.email.trim()}`,
      "",
      values.pitch.trim(),
    ].join("\n");

    const href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
      `Proposition d'annonce — ${values.name.trim()}`,
    )}&body=${encodeURIComponent(body)}`;
    setMailto(href);
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-white">Type de proposition</legend>
        <div className="flex flex-wrap gap-2">
          {[
            ["site", "Site ou SaaS"],
            ["marque", "Marque ou Instagram"],
            ["actualite", "Actualité digitale"],
          ].map(([value, label]) => (
            <label
              key={value}
              className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm ${
                values.kind === value
                  ? "border-[#7C3AED] bg-[#7C3AED] text-white"
                  : "border-white/10 text-zinc-300"
              }`}
            >
              <input
                type="radio"
                name="kind"
                value={value}
                checked={values.kind === value}
                onChange={() => update("kind", value)}
                className="sr-only"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="Nom du projet" error={errors.name}>
        <input
          value={values.name}
          onChange={(event) => update("name", event.target.value)}
          className={inputClass}
          required
        />
      </Field>

      <Field label="URL publique" error={errors.url}>
        <input
          type="url"
          inputMode="url"
          placeholder="https://"
          value={values.url}
          onChange={(event) => update("url", event.target.value)}
          className={inputClass}
          required
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Rubrique" error={errors.category}>
          <select
            value={values.category}
            onChange={(event) =>
              update("category", event.target.value as CategorySlug | "")
            }
            className={inputClass}
            required
          >
            <option value="">Choisir</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Marché ou ville" error={errors.market}>
          <input
            value={values.market}
            onChange={(event) => update("market", event.target.value)}
            className={inputClass}
            placeholder="Casablanca, Maroc, francophonie…"
            required
          />
        </Field>
      </div>

      <Field label="E-mail de contact" error={errors.email}>
        <input
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(event) => update("email", event.target.value)}
          className={inputClass}
          required
        />
      </Field>

      <Field
        label="Pourquoi cette annonce mérite une fiche"
        error={errors.pitch}
      >
        <textarea
          value={values.pitch}
          onChange={(event) => update("pitch", event.target.value)}
          className={`${inputClass} min-h-36 py-3`}
          required
          minLength={80}
        />
      </Field>

      <label className="flex items-start gap-3 text-sm text-zinc-300">
        <input
          type="checkbox"
          checked={values.consent}
          onChange={(event) => update("consent", event.target.checked)}
          className="mt-1 size-4 accent-[#7C3AED]"
        />
        <span>
          Je confirme que le projet est réel, identifiable, et que ce n’est pas
          une demande de lien sponsorisé ni une ferme de liens.
        </span>
      </label>
      {errors.consent ? (
        <p className="text-sm text-[#F59E0B]">{errors.consent}</p>
      ) : null}

      <button
        type="submit"
        className="rounded-full bg-[#7C3AED] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#6D28D9]"
      >
        Vérifier la proposition
      </button>

      {mailto ? (
        <div className="rounded-2xl border border-[#7C3AED]/40 bg-[#7C3AED]/10 p-4 text-sm leading-6 text-zinc-200">
          <p>
            La proposition est complète. Rien n’est stocké sur le serveur :
            ouvrez votre messagerie pour envoyer le message à la rédaction. La
            publication reste manuelle.
          </p>
          <a
            href={mailto}
            className="mt-3 inline-flex rounded-full bg-white px-4 py-2 font-medium text-black"
          >
            Envoyer à la rédaction
          </a>
        </div>
      ) : null}
    </form>
  );
}

const inputClass =
  "w-full rounded-xl border border-white/10 bg-[#09090B] px-3 text-sm text-white outline-none h-11 focus:border-[#7C3AED]";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-white">{label}</span>
      {children}
      {error ? <span className="block text-sm text-[#F59E0B]">{error}</span> : null}
    </label>
  );
}
