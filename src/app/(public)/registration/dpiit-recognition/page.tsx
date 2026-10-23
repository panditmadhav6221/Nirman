import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BadgeCheck, ExternalLink, ShieldAlert } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Markdown } from "@/components/ui/Markdown";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPublishedPage } from "@/lib/public-data";

export const metadata = {
  title: "DPIIT Startup Recognition",
  description:
    "An educational overview of Startup India / DPIIT recognition: purpose, typical eligibility themes, application preparation, limitations and official verification.",
};

export default async function DpiitPage() {
  const page = await getPublishedPage("registration-dpiit-recognition");
  if (!page) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Registration Hub"
        title={page.title}
        description={page.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Registration", href: "/registration" },
          { label: "DPIIT Recognition" },
        ]}
        accent="blue"
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <article>
            <Markdown>{page.content}</Markdown>
            {page.verificationNote && (
              <p className="mt-8 rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
                <strong>Verification note:</strong> {page.verificationNote}
              </p>
            )}

            <div className="mt-10 rounded-xl border border-line bg-surface p-5">
              <h2 className="font-display text-xl font-bold text-navy-900">
                Check the official application
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Eligibility thresholds and the application flow can change. Use the official
                Startup India portal and do not pay unofficial intermediaries.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href="https://www.startupindia.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  Startup India
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <Link
                  href="/registration/documents"
                  className="inline-flex items-center gap-2 rounded-lg border border-navy-200 bg-white px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-navy-50"
                >
                  Prepare documents
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          <aside className="space-y-5">
            <div className="card-surface p-5">
              <div className="flex items-center gap-2">
                <BadgeCheck className="h-5 w-5 text-teal-700" aria-hidden="true" />
                <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
                  Recognition ≠ funding
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                DPIIT recognition is not a promise of investment, grants, tax benefits or
                incubation support. Each programme has separate terms.
              </p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-bold">Eligibility changes</p>
                  <p className="mt-1 leading-relaxed">
                    Do not rely on summaries on this page. Confirm the current criteria and
                    definitions on Startup India.
                  </p>
                </div>
              </div>
            </div>
            <nav aria-label="Registration pages" className="card-surface p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
                Related pages
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link
                    href="/registration/incorporation"
                    className="hover:text-teal-800 hover:underline"
                  >
                    Incorporation guide
                  </Link>
                </li>
                <li>
                  <Link
                    href="/registration/structures"
                    className="hover:text-teal-800 hover:underline"
                  >
                    Business structures
                  </Link>
                </li>
                <li>
                  <Link
                    href="/registration/documents"
                    className="hover:text-teal-800 hover:underline"
                  >
                    Document checklist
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
              { label: "Registration", href: "/registration" },
              { label: "DPIIT Recognition" },
            ]}
          />
        </div>
      </div>
    </>
  );
}
