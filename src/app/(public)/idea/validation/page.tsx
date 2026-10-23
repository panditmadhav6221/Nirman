import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, FileText, ShieldAlert } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Markdown } from "@/components/ui/Markdown";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPublishedPage, getPublishedResources } from "@/lib/public-data";
import { formatDate } from "@/lib/format";

export const metadata = {
  title: "Idea Validation",
  description:
    "A practical guide to problem discovery, customer interviews, alternatives, feasibility, prototypes, testing assumptions and refining a business model.",
};

export default async function IdeaValidationPage() {
  const [page, resources] = await Promise.all([
    getPublishedPage("idea-validation"),
    getPublishedResources(),
  ]);
  if (!page) notFound();

  const related = resources.filter((resource) =>
    [
      "problem-statement-template",
      "customer-discovery-question-bank",
      "business-model-canvas",
      "mvp-planning-checklist",
    ].includes(resource.slug),
  );

  return (
    <>
      <PageHeader
        eyebrow="Idea Hub"
        title={page.title}
        description={page.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Idea", href: "/idea" },
          { label: "Idea Validation" },
        ]}
        accent="amber"
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <article>
            <Markdown>{page.content}</Markdown>
            {page.verificationNote && (
              <p className="mt-8 rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
                <strong>Verification note:</strong> {page.verificationNote}
              </p>
            )}

            <div className="mt-10 flex flex-col gap-3 rounded-xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-teal-800">
                  Next
                </p>
                <p className="mt-1 font-display text-lg font-bold text-navy-900">
                  Turn your evidence into a plan
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/idea/resources"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  Use the templates
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/idea/opportunities"
                  className="inline-flex items-center gap-2 rounded-lg border border-navy-200 bg-white px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-navy-50"
                >
                  Find opportunities
                </Link>
              </div>
            </div>
          </article>

          <aside className="space-y-6">
            <div className="card-surface p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
                Related templates
              </h2>
              <ul className="mt-3 space-y-3">
                {related.map((resource) => (
                  <li key={resource.id}>
                    <Link
                      href="/idea/resources"
                      className="group flex gap-2.5 text-sm text-navy-800 hover:text-teal-800"
                    >
                      <FileText
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                        aria-hidden="true"
                      />
                      <span>
                        <span className="font-semibold group-hover:underline">
                          {resource.title}
                        </span>
                        <span className="mt-0.5 block text-xs text-muted">
                          Updated {formatDate(resource.lastUpdatedAt)}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/idea/resources"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-teal-800 hover:underline"
              >
                Open resource library
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-bold">No guarantees</p>
                  <p className="mt-1 leading-relaxed">
                    Validation reduces uncertainty; it cannot guarantee commercial success,
                    funding or eligibility for any programme.
                  </p>
                </div>
              </div>
            </div>

            <nav aria-label="Idea guidance" className="card-surface p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
                More in the Idea Hub
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href="/idea/resources" className="hover:text-teal-800 hover:underline">
                    Templates & resources
                  </Link>
                </li>
                <li>
                  <Link href="/idea/opportunities" className="hover:text-teal-800 hover:underline">
                    Competitions & mentorship
                  </Link>
                </li>
                <li>
                  <Link href="/idea/submit" className="hover:text-teal-800 hover:underline">
                    Submit an idea
                  </Link>
                </li>
              </ul>
            </nav>
          </aside>
        </div>

        <div className="mt-12">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Idea", href: "/idea" },
              { label: "Idea Validation" },
            ]}
          />
        </div>
      </div>
    </>
  );
}
