import Link from "next/link";
import { CalendarClock, ExternalLink, Flag } from "lucide-react";
import { OpportunityCard } from "@/components/public/cards";
import { formatDate } from "@/lib/format";
import { DEMO_NOTICE } from "@/lib/constants";

type Item = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  organization: string;
  category: string;
  stage: string;
  sector: string;
  amountNote: string | null;
  deadline: Date | null;
  applicationStatus: string;
  verificationStatus: string;
  isDemo: boolean;
};

type Result = {
  items: Item[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export function OpportunityList({ result }: { result: Result }) {
  if (result.items.length === 0) {
    return (
      <section aria-label="Opportunities">
        <div className="card-surface p-6 text-center">
          <Flag className="mx-auto h-8 w-8 text-navy-300" aria-hidden="true" />
          <h2 className="mt-3 font-display text-xl font-bold text-navy-900">
            No opportunities match these filters
          </h2>
          <p className="mt-2 text-sm text-muted">
            Remove some filters or try a different search term. All listed opportunities
            need verification.
          </p>
          <Link
            href="/funding"
            className="mt-4 inline-flex items-center justify-center rounded-lg border border-navy-200 px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-navy-50"
          >
            Clear all filters
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Opportunities">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-muted">
          Showing {result.items.length} of {result.total} published records
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {result.items.map((item) => (
          <div key={item.id} className="relative">
            {item.isDemo && (
              <span className="absolute left-3 top-3 inline-flex items-center rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-900">
                Demonstration
              </span>
            )}
            <OpportunityCard
              opportunity={{
                id: item.id,
                slug: item.slug,
                title: item.title,
                summary: item.summary,
                organization: item.organization,
                category: item.category,
                stage: item.stage,
                sector: item.sector,
                applicationStatus: item.applicationStatus,
                verificationStatus: item.verificationStatus,
                isDemo: item.isDemo,
                amountNote: item.amountNote,
                deadline: item.deadline,
                lastVerifiedAt: null,
                description: "",
                eligibility: "",
                supportDetails: "",
                requiredDocuments: null,
                applicationSteps: "",
                openingDate: null,
                officialUrl: null,
                sourceUrl: null,
                reviewerNotes: null,
                status: "PUBLISHED",
                publishedAt: new Date(),
                createdAt: new Date(),
                updatedAt: new Date(),
              } as any}
            />
          </div>
        ))}
      </div>
      {result.totalPages > 1 && (
        <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-2">
          {Array.from({ length: result.totalPages }).map((_, index) => {
            const page = index + 1;
            const active = page === result.page;
            const params = new URLSearchParams(typeof window === "undefined" ? "" : window.location.search);
            params.set("page", String(page));
            return (
              <Link
                key={page}
                href={`/funding?${params.toString()}`}
                className={`rounded-lg px-3 py-2 text-sm font-semibold ${
                  active
                    ? "bg-navy-900 text-white"
                    : "border border-navy-200 text-navy-900 hover:bg-navy-50"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {page}
              </Link>
            );
          })}
        </nav>
      )}
      <p className="mt-6 flex items-start gap-2 rounded-lg border border-line bg-surface p-3 text-xs leading-relaxed text-muted">
        <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
        <span>
          {DEMO_NOTICE} Links to official portals must be verified before applying.
        </span>
      </p>
    </section>
  );
}
