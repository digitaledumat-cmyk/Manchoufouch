import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-start px-4 py-24 sm:px-6">
      <p className="text-sm font-medium text-[#F59E0B]">404</p>
      <h1 className="mt-3 text-4xl font-semibold text-white">
        Cette page n&apos;existe pas
      </h1>
      <p className="mt-4 text-zinc-400">
        L&apos;adresse est inconnue ou la fiche n&apos;est plus en ligne.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-[#7C3AED] px-5 py-2.5 text-sm font-medium text-white"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
