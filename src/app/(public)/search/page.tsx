import { Search as SearchIcon } from "lucide-react";
import { searchPublicContent } from "@/lib/public-data";
import { SearchResultsList } from "@/components/search/SearchResultsList";

export const metadata = {
  title: "Search",
  description: "Search published pages, templates, competitions and funding records.",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q : "";

  const results = q.trim().length >= 2 ? await searchPublicContent(q) : [];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">Search</p>
        <h1 className="mt-1 font-display text-3xl font-bold text-navy-900 sm:text-4xl">
          Find guides, templates and opportunities
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
          Search across published content pages, templates, competitions and funding records.
          Results show only published and verifiable items.
        </p>
      </header>

      <form action="/search" className="card-surface flex items-center gap-2 p-2">
        <SearchIcon className="ml-2 h-5 w-5 text-navy-400" aria-hidden="true" />
        <input
          name="q"
          defaultValue={q}
          placeholder="Search e.g. DPIIT, pitch deck, grant, validation"
          className="w-full border-0 bg-transparent px-2 py-2 text-sm text-navy-900 outline-none placeholder:text-navy-300"
          autoComplete="off"
        />
        <button
          type="submit"
          className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
        >
          Search
        </button>
      </form>

      <section className="mt-8" aria-live="polite">
        {q.trim().length < 2 ? (
          <p className="text-sm text-muted">Enter at least two characters to search.</p>
        ) : results.length === 0 ? (
          <div className="card-surface p-6 text-center">
            <h2 className="font-display text-lg font-bold text-navy-900">No results</h2>
            <p className="mt-2 text-sm text-muted">
              Nothing published matched &quot;{q}&quot;. Try a different term or browse Idea,
              Registration or Funding.
            </p>
          </div>
        ) : (
          <SearchResultsList results={results} query={q} />
        )}
      </section>
    </div>
  );
}
