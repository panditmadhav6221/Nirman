import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPublishedPage, getPublishedOpportunities } from "@/lib/public-data";
import {
  APPLICATION_STATUSES,
  FUNDING_CATEGORIES,
  SECTORS,
  STARTUP_STAGES,
} from "@/lib/constants";
import { FundingFiltersPanel } from "@/components/funding/FundingFiltersPanel";
import { OpportunityList } from "@/components/funding/OpportunityList";

export const metadata = {
  title: "Funding Hub",
  description:
    "Directory of funding and support opportunities with clear demo labels, verification status and no unverified amounts.",
};

export default async function FundingPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const page = await getPublishedPage("funding");
  if (!page) notFound();

  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q : undefined;
  const stage = typeof params.stage === "string" ? params.stage : undefined;
  const category = typeof params.category === "string" ? params.category : undefined;
  const sector = typeof params.sector === "string" ? params.sector : undefined;
  const status = typeof params.status === "string" ? params.status : undefined;
  const pageNum = typeof params.page === "string" ? Number(params.page) : 1;

  const result = await getPublishedOpportunities({
    q,
    stage,
    category,
    sector,
    status,
    page: Number.isNaN(pageNum) ? 1 : pageNum,
    pageSize: 9,
  });

  return (
    <>
      <PageHeader
        eyebrow="Funding Hub"
        title={page.title}
        description={page.summary}
        crumbs={[{ label: "Home", href: "/" }, { label: "Funding" }]}
        accent="teal"
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          <p className="font-bold">Demonstration records only</p>
          <p className="mt-1 leading-relaxed">
            Opportunities marked as a demonstration record are seed data created for testing
            only. They are not live schemes, carry no verified amounts or deadlines unless
            explicitly confirmed, and must not be treated as funding advice. Always verify on
            the official source.
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <FundingFiltersPanel
            filters={{ q, stage, category, sector, status }}
            stages={STARTUP_STAGES}
            categories={FUNDING_CATEGORIES}
            sectors={SECTORS}
            statuses={APPLICATION_STATUSES}
          />
          <OpportunityList result={result} />
        </div>
      </div>
    </>
  );
}
