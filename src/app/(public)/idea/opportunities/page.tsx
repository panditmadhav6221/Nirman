import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarX2 } from "lucide-react";
import { IdeaOpportunityCard } from "@/components/public/cards";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { EmptyState } from "@/components/ui/EmptyState";
import { Markdown } from "@/components/ui/Markdown";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPublishedIdeaOpportunities, getPublishedPage } from "@/lib/public-data";

export const metadata = {
  title: "Competitions & Mentorship",
  description:
    "Competitions, mentorship programmes and campus innovation opportunities for student founders. Every listing shows verification status.",
};

export default async function IdeaOpportunitiesPage() {
  const [page, opportunities] = await Promise.all([
    getPublishedPage("idea-opportunities"),
    getPublishedIdeaOpportunities(),
  ]);
  if (!page) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Idea Hub"
        title={page.title}
        description={page.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Idea", href: "/idea" },
          { label: "Competitions & Mentorship" },
        ]}
        accent="amber"
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div>
            <Markdown>{page.content}</Markdown>

            <div className="mt-8">
              <DemoNotice />
            </div>

            <section className="mt-8" aria-labelledby="opportunity-listings">
              <div className="flex items-end justify-between gap-3">
                <h2
                  id="opportunity-listings"
                  className="font-display text-2xl font-bold text-navy-900"
                >
                  Listings
                </h2>
                <span className="text-xs font-semibold text-muted">
                  {opportunities.length} published
                </span>
              </div>
              {opportunities.length > 0 ? (
                <div className="mt-4 grid gap-5 md:grid-cols-2">
                  {opportunities.map((opportunity) => (
                    <IdeaOpportunityCard
                      key={opportunity.id}
                      opportunity={opportunity}
                    />
                  ))}
                </div>
              ) : (
                <div className="mt-4">
                  <EmptyState
                    icon={<CalendarX2 className="h-5 w-5" aria-hidden="true" />}
                    title="No competitions or mentorship listings"
                    description="No verified opportunities are published at the moment. The Incubation Cell will not invent dates, organisers or application links."
                  />
                </div>
              )}
            </section>

            <div className="mt-8 rounded-lg border border-line bg-surface p-4 text-xs leading-relaxed text-muted">
              <strong className="text-navy-800">Verification:</strong> Each record should show
              an official source and last-verified date before you apply. Demonstration
              records are not live opportunities. Always confirm with the organiser.
            </div>
          </div>

          <aside className="space-y-5">
            <div className="card-surface p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
                Prepare first
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Most competitions and mentorship applications are stronger when you can
                describe the problem and evidence clearly.
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link
                    href="/idea/validation"
                    className="inline-flex items-center gap-2 hover:text-teal-800 hover:underline"
                  >
                    Validation guide
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/idea/resources"
                    className="inline-flex items-center gap-2 hover:text-teal-800 hover:underline"
                  >
                    Templates & worksheets
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/funding"
                    className="inline-flex items-center gap-2 hover:text-teal-800 hover:underline"
                  >
                    Funding directory
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        <div className="mt-12">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Idea", href: "/idea" },
              { label: "Competitions & Mentorship" },
            ]}
          />
        </div>
      </div>
    </>
  );
}
