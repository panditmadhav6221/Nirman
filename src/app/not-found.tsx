import Link from "next/link";
import { ArrowLeft, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">404</p>
      <h1 className="mt-2 font-display text-4xl font-bold text-navy-900 sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The page you are looking for does not exist or may have moved. Use the links below
        to find guides, templates or opportunities.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          Go home
        </Link>
        <Link
          href="/search"
          className="inline-flex items-center gap-2 rounded-lg border border-navy-200 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-navy-50"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          Search
        </Link>
        <Link
          href="/idea"
          className="inline-flex items-center gap-2 rounded-lg border border-navy-200 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-navy-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Idea Hub
        </Link>
      </div>
    </main>
  );
}
