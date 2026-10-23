import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, Info } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Markdown } from "@/components/ui/Markdown";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPublishedPage } from "@/lib/public-data";

export const metadata = {
  title: "Incorporation Guide",
  description:
    "An orientation to company incorporation in India, from ownership decisions to post-registration compliance, with official source links.",
};

export default async function IncorporationPage() {
  const page = await getPublishedPage("registration-incorporation");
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
          { label: "Incorporation Guide" },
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

            <div className="mt-10 flex flex-col gap-3 rounded-xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-navy-800">
                <strong className="text-navy-900">Prepare documents next.</strong> Confirm
                each item against the current official checklist.
              </p>
              <Link
                href="/registration/documents"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
              >
                Document checklist
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <aside className="space-y-5">
            <div className="card-surface p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
                Official destinations
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Use official portals only. This site does not link to filing agents or paid
                intermediaries.
              </p>
              <ul className="mt-3 space-y-3 text-sm">
                <li>
                  <a
                    href="https://www.mca.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-teal-800 underline"
                  >
                    MCA portal
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.startupindia.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-teal-800 underline"
                  >
                    Startup India
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              </ul>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <p className="leading-relaxed">
                  Process names, forms and fees change. Do not file based only on this page.
                </p>
              </div>
            </div>
            <nav aria-label="Registration pages" className="card-surface p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
                Related pages
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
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
                    href="/registration/dpiit-recognition"
                    className="hover:text-teal-800 hover:underline"
                  >
                    DPIIT recognition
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
              { label: "Incorporation Guide" },
            ]}
          />
        </div>
      </div>
    </>
  );
}
