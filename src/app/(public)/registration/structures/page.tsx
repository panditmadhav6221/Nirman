import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Scale, TriangleAlert } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Markdown } from "@/components/ui/Markdown";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPublishedPage } from "@/lib/public-data";

export const metadata = {
  title: "Business Structures",
  description:
    "Compare sole proprietorship, partnership, LLP and private limited company: ownership, liability, compliance, advantages and limitations.",
};

export default async function StructuresPage() {
  const page = await getPublishedPage("registration-structures");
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
          { label: "Business Structures" },
        ]}
        accent="blue"
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_310px]">
          <article>
            <Markdown>{page.content}</Markdown>
            {page.verificationNote && (
              <p className="mt-8 rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
                <strong>Verification note:</strong> {page.verificationNote}
              </p>
            )}

            <div className="mt-10 rounded-xl border border-line bg-surface p-5">
              <h2 className="font-display text-xl font-bold text-navy-900">
                Continue the journey
              </h2>
              <p className="mt-1 text-sm text-muted">
                Once you have a shortlist, understand the incorporation process and the
                documents that may be requested.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href="/registration/incorporation"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  Incorporation guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/registration/documents"
                  className="inline-flex items-center gap-2 rounded-lg border border-navy-200 bg-white px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-navy-50"
                >
                  Document checklist
                </Link>
              </div>
            </div>
          </article>

          <aside className="space-y-5">
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-5 text-sm text-blue-950">
              <div className="flex items-start gap-2.5">
                <Scale className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-bold">No universally best structure</p>
                  <p className="mt-1 leading-relaxed">
                    Liability, investment plans, ownership and compliance capacity all matter.
                    Seek professional advice before filing.
                  </p>
                </div>
              </div>
            </div>
            <div className="card-surface p-5">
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
            </div>
            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-muted">
              <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
              <p>
                Requirements and fees change. Confirm current rules on{" "}
                <a
                  href="https://www.mca.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-teal-800 underline"
                >
                  mca.gov.in
                </a>
                .
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-12">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Registration", href: "/registration" },
              { label: "Business Structures" },
            ]}
          />
        </div>
      </div>
    </>
  );
}
