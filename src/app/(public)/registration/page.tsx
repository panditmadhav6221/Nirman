import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Building2,
  FileCheck2,
  FileSearch,
  ShieldCheck,
} from "lucide-react";
import { Markdown } from "@/components/ui/Markdown";
import { PageHeader } from "@/components/ui/PageHeader";
import { REGISTRATION_NAV } from "@/lib/constants";
import { getPublishedPage } from "@/lib/public-data";

export const metadata = {
  title: "Registration Hub",
  description:
    "Understand business structures, incorporation, Startup India recognition and document preparation.",
};

const icons = [Building2, FileSearch, ShieldCheck, FileCheck2];

export default async function RegistrationHubPage() {
  const page = await getPublishedPage("registration");
  if (!page) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Registration Hub"
        title={page.title}
        description={page.summary}
        crumbs={[{ label: "Home", href: "/" }, { label: "Registration" }]}
        accent="blue"
      >
        <Link
          href="/registration/structures"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-400"
        >
          Compare structures
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div>
            <Markdown>{page.content}</Markdown>
            {page.verificationNote && (
              <p className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
                <strong>Verification note:</strong> {page.verificationNote}
              </p>
            )}
          </div>
          <aside className="card-surface h-fit p-5">
            <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
              Official sources
            </h2>
            <ul className="mt-3 space-y-3 text-sm">
              <li>
                <a
                  href="https://www.mca.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-teal-800 underline underline-offset-2"
                >
                  Ministry of Corporate Affairs
                </a>
                <span className="mt-0.5 block text-xs text-muted">mca.gov.in</span>
              </li>
              <li>
                <a
                  href="https://www.startupindia.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-teal-800 underline underline-offset-2"
                >
                  Startup India
                </a>
                <span className="mt-0.5 block text-xs text-muted">startupindia.gov.in</span>
              </li>
            </ul>
            <p className="mt-4 rounded bg-surface p-3 text-xs leading-relaxed text-muted">
              Always check the current process and fees on the official portal. This site does
              not reproduce filing forms.
            </p>
          </aside>
        </div>

        <section className="mt-14" aria-labelledby="registration-guides">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">
            Guides
          </p>
          <h2
            id="registration-guides"
            className="mt-1 font-display text-2xl font-bold text-navy-900"
          >
            Four steps to understand
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {REGISTRATION_NAV.map((item, index) => {
              const Icon = icons[index] ?? Building2;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="card-surface group flex gap-4 p-5 transition-colors hover:border-blue-300 hover:bg-blue-50/30"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-800">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="flex items-center gap-1.5 font-display text-lg font-bold text-navy-900">
                      {item.label}
                      <ArrowRight
                        className="h-4 w-4 text-navy-300 group-hover:text-blue-700"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">
                      {item.description}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <nav
          aria-label="Suggested registration journey"
          className="mt-12 rounded-xl border border-line bg-surface p-6"
        >
          <h2 className="font-display text-xl font-bold text-navy-900">
            Suggested order
          </h2>
          <ol className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            {["Business structure", "Incorporation", "DPIIT recognition", "Documents"].map(
              (step, index) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="rounded-lg border border-line bg-white px-3 py-2 font-semibold text-navy-800">
                    {index + 1}. {step}
                  </span>
                  {index < 3 && (
                    <ArrowRight className="h-4 w-4 text-navy-300" aria-hidden="true" />
                  )}
                </li>
              ),
            )}
          </ol>
          <p className="mt-3 text-xs leading-relaxed text-muted">
            This is a suggested learning order, not a legal requirement. Some steps may not
            apply to your entity or may happen in a different sequence.
          </p>
        </nav>
      </div>
    </>
  );
}
