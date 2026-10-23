import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, ExternalLink, FileText, ShieldCheck, TriangleAlert } from "lucide-react";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { Markdown } from "@/components/ui/Markdown";
import { PageHeader } from "@/components/ui/PageHeader";
import { OpportunityCard } from "@/components/public/cards";
import { formatDate } from "@/lib/format";
import { getPublishedOpportunity, getRelatedOpportunities } from "@/lib/public-data";
import {
  APPLICATION_STATUS_LABELS,
  FUNDING_CATEGORIES,
  SECTORS,
  STARTUP_STAGES,
  VERIFICATION_STATUS_LABELS,
  labelFor,
} from "@/lib/constants";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const opportunity = await getPublishedOpportunity(slug);
  if (!opportunity) return { title: "Funding opportunity" };
  return {
    title: opportunity.title,
    description: opportunity.summary,
  };
}

export default async function FundingDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const opportunity = await getPublishedOpportunity(slug);
  if (!opportunity) notFound();

  const related = await getRelatedOpportunities(opportunity.category, opportunity.id, 3);

  return (
    <>
      <PageHeader
        eyebrow="Funding Hub"
        title={opportunity.title}
        description={opportunity.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Funding", href: "/funding" },
          { label: opportunity.title },
        ]}
        accent="teal"
      >
        <Link
          href="/funding"
          className="inline-flex items-center gap-2 rounded-lg border border-teal-200 bg-white px-4 py-2 text-sm font-semibold text-teal-900 hover:bg-teal-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to directory
        </Link>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {opportunity.isDemo && <DemoNotice />}

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article className="space-y-8">
            <section className="card-surface p-5 sm:p-6">
              <h2 className="font-display text-xl font-bold text-navy-900">Overview</h2>
              <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-muted">Organization</dt>
                  <dd className="mt-1 text-sm text-navy-900">{opportunity.organization}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-muted">Category</dt>
                  <dd className="mt-1 text-sm text-navy-900">{labelFor(FUNDING_CATEGORIES, opportunity.category)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-muted">Stage</dt>
                  <dd className="mt-1 text-sm text-navy-900">{labelFor(STARTUP_STAGES, opportunity.stage)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-muted">Sector</dt>
                  <dd className="mt-1 text-sm text-navy-900">{labelFor(SECTORS, opportunity.sector)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-muted">Application status</dt>
                  <dd className="mt-1 text-sm text-navy-900">{APPLICATION_STATUS_LABELS[opportunity.applicationStatus] ?? opportunity.applicationStatus}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-muted">Verification</dt>
                  <dd className="mt-1 text-sm text-navy-900">{VERIFICATION_STATUS_LABELS[opportunity.verificationStatus] ?? opportunity.verificationStatus}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-muted">Opens</dt>
                  <dd className="mt-1 text-sm text-navy-900">{formatDate(opportunity.openingDate)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-muted">Deadline</dt>
                  <dd className="mt-1 text-sm text-navy-900">{formatDate(opportunity.deadline)}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-bold uppercase tracking-wide text-muted">Amount / support (as stated)</dt>
                  <dd className="mt-1 text-sm text-navy-900">{opportunity.amountNote || "Not confirmed. Verify with official source."}</dd>
                </div>
              </dl>
            </section>

            <section className="card-surface p-5 sm:p-6">
              <h2 className="font-display text-xl font-bold text-navy-900">Description</h2>
              <div className="prose-site mt-4">
                <Markdown>{opportunity.description}</Markdown>
              </div>
            </section>

            <section className="card-surface p-5 sm:p-6">
              <h2 className="font-display text-xl font-bold text-navy-900">Eligibility</h2>
              <div className="prose-site mt-4">
                <Markdown>{opportunity.eligibility}</Markdown>
              </div>
            </section>

            <section className="card-surface p-5 sm:p-6">
              <h2 className="font-display text-xl font-bold text-navy-900">Support details</h2>
              <div className="prose-site mt-4">
                <Markdown>{opportunity.supportDetails}</Markdown>
              </div>
            </section>

            <section className="card-surface p-5 sm:p-6">
              <h2 className="font-display text-xl font-bold text-navy-900">Application steps</h2>
              <div className="prose-site mt-4">
                <Markdown>{opportunity.applicationSteps}</Markdown>
              </div>
            </section>

            {opportunity.requiredDocuments && (
              <section className="card-surface p-5 sm:p-6">
                <h2 className="font-display text-xl font-bold text-navy-900">Required documents (as stated)</h2>
                <div className="prose-site mt-4">
                  <Markdown>{opportunity.requiredDocuments}</Markdown>
                </div>
              </section>
            )}
          </article>

          <aside className="space-y-5">
            <div className="rounded-xl border border-line bg-white p-5">
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-navy-900">
                <ShieldCheck className="h-4 w-4 text-teal-700" aria-hidden="true" />
                Apply safely
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Only apply via the official portal. The Incubation Cell does not collect application fees through this site.
              </p>
              <div className="mt-4 space-y-2">
                {opportunity.officialUrl && (
                  <a
                    href={opportunity.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
                  >
                    Official application page
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
                {opportunity.sourceUrl && (
                  <a
                    href={opportunity.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-navy-200 px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-navy-50"
                  >
                    Source / notification
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
                {!opportunity.officialUrl && !opportunity.sourceUrl && (
                  <p className="rounded-lg bg-surface p-3 text-xs leading-relaxed text-muted">
                    No official or source URL was provided in this record. Treat this as unverified and look it up on the organization&apos;s official website.
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
              <div className="flex items-start gap-2.5">
                <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-bold">No guarantees</p>
                  <p className="mt-1 leading-relaxed">
                    Dates, amounts, eligibility and benefits may change. This directory shows
                    educational information with verification status, not recommendations.
                  </p>
                </div>
              </div>
            </div>

            <div className="card-surface p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">Quick facts</h2>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  Deadline: {formatDate(opportunity.deadline)}
                </li>
                <li className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  Category: {labelFor(FUNDING_CATEGORIES, opportunity.category)}
                </li>
              </ul>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-12" aria-labelledby="related-funding">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">Related</p>
            <h2 id="related-funding" className="mt-1 font-display text-2xl font-bold text-navy-900">
              Similar opportunities
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <OpportunityCard
                  key={item.id}
                  opportunity={
                    {
                      ...item,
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
                    } as any
                  }
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
