import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, ShieldAlert } from "lucide-react";
import { DocumentChecklist } from "@/components/registration/DocumentChecklist";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Markdown } from "@/components/ui/Markdown";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPublishedPage } from "@/lib/public-data";

export const metadata = {
  title: "Document Checklist",
  description:
    "A caveated checklist of documents that may be requested for company/LLP registration and DPIIT recognition, with source references.",
};

export default async function DocumentsPage() {
  const page = await getPublishedPage("registration-documents");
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
          { label: "Document Checklist" },
        ]}
        accent="blue"
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div>
            <Markdown>{page.content}</Markdown>

            <div className="mt-8">
              <DocumentChecklist />
            </div>

            <div className="mt-6 rounded-lg border border-line bg-surface p-4 text-xs leading-relaxed text-muted">
              <strong className="text-navy-800">No universal list:</strong> documents depend on
              your legal structure, state, activity and the current application. Nothing here
              is marked universally mandatory. Verify with the{" "}
              <a
                href="https://www.mca.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-teal-800 underline"
              >
                MCA
              </a>{" "}
              and{" "}
              <a
                href="https://www.startupindia.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-teal-800 underline"
              >
                Startup India
              </a>
              .
            </div>
          </div>

          <aside className="space-y-5">
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-bold">Protect personal documents</p>
                  <p className="mt-1 leading-relaxed">
                    Share identity documents only through official channels. This site does
                    not collect them through the checklist.
                  </p>
                </div>
              </div>
            </div>
            <div className="card-surface p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
                Official portals
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a
                    href="https://www.mca.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-teal-800 underline"
                  >
                    MCA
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
                    href="/registration/incorporation"
                    className="inline-flex items-center gap-1 hover:text-teal-800 hover:underline"
                  >
                    Incorporation guide
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
              </ul>
            </nav>
          </aside>
        </div>

        <div className="mt-12">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Registration", href: "/registration" },
              { label: "Document Checklist" },
            ]}
          />
        </div>
      </div>
    </>
  );
}
