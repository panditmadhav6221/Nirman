import Link from "next/link";
import { ArrowRight, FileText, GraduationCap, Lightbulb, Megaphone, ReceiptText } from "lucide-react";
import type { SearchResult } from "@/lib/public-data";

const icons = {
  Page: FileText,
  Guide: GraduationCap,
  Template: ReceiptText,
  Competition: Megaphone,
  Funding: Lightbulb,
};

export function SearchResultsList({ results, query }: { results: SearchResult[]; query: string }) {
  return (
    <div>
      <p className="mb-4 text-sm text-muted">
        {results.length} result{results.length === 1 ? "" : "s"} for &quot;{query}&quot;
      </p>
      <ul className="space-y-3">
        {results.map((result) => {
          const Icon = icons[result.type] ?? FileText;
          return (
            <li key={`${result.type}-${result.href}-${result.title}`}>
              <Link
                href={result.href}
                className="card-surface group flex items-start gap-3 p-4 transition-colors hover:border-teal-300 hover:bg-teal-50/30"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface text-teal-700">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="font-semibold text-navy-900">{result.title}</span>
                    <span className="rounded bg-navy-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-navy-700">
                      {result.type}
                    </span>
                    {result.meta && (
                      <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-900">
                        {result.meta}
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">
                    {result.description}
                  </span>
                </span>
                <ArrowRight className="mt-1 h-4 w-4 text-navy-300 group-hover:text-teal-700" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
