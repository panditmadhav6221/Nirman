import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Download, FileWarning } from "lucide-react";
import { ResourceCard } from "@/components/public/cards";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Markdown } from "@/components/ui/Markdown";
import { PageHeader } from "@/components/ui/PageHeader";
import { getPublishedPage, getPublishedResources } from "@/lib/public-data";
import { RESOURCE_CATEGORIES, labelFor } from "@/lib/constants";

export const metadata = {
  title: "Templates & Resources",
  description:
    "Download working templates for problem statements, customer discovery, business models, prototypes, pitching, business planning and funding preparation.",
};

export default async function IdeaResourcesPage() {
  const [page, resources] = await Promise.all([
    getPublishedPage("idea-resources"),
    getPublishedResources(),
  ]);
  if (!page) notFound();

  const groups = RESOURCE_CATEGORIES.map((category) => ({
    ...category,
    items: resources.filter((resource) => resource.category === category.value),
  })).filter((group) => group.items.length > 0);

  return (
    <>
      <PageHeader
        eyebrow="Idea Hub"
        title="Templates & Resources"
        description={page.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Idea", href: "/idea" },
          { label: "Templates & Resources" },
        ]}
        accent="amber"
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div>
            <Markdown>{page.content}</Markdown>

            <div className="mt-8 space-y-10">
              {groups.map((group) => (
                <section key={group.value} aria-labelledby={`group-${group.value}`}>
                  <div className="flex items-center justify-between gap-3">
                    <h2
                      id={`group-${group.value}`}
                      className="font-display text-2xl font-bold text-navy-900"
                    >
                      {group.label}
                    </h2>
                    <span className="text-xs font-semibold text-muted">
                      {group.items.length} item{group.items.length === 1 ? "" : "s"}
                    </span>
                  </div>
                  <div className="mt-4 grid gap-5 md:grid-cols-2">
                    {group.items.map((resource) => (
                      <ResourceCard key={resource.id} resource={resource} />
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {resources.length === 0 && (
              <div className="mt-8 rounded-xl border border-dashed border-line p-8 text-center text-sm text-muted">
                No resources are published yet.
              </div>
            )}
          </div>

          <aside className="space-y-5">
            <div className="card-surface p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
                Related guides
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/idea/validation"
                    className="inline-flex items-center gap-2 hover:text-teal-800 hover:underline"
                  >
                    Idea validation guide
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/idea/opportunities"
                    className="inline-flex items-center gap-2 hover:text-teal-800 hover:underline"
                  >
                    Competitions & mentorship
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

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
              <div className="flex items-start gap-2.5">
                <FileWarning className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-bold">Draft working documents</p>
                  <p className="mt-1 leading-relaxed">
                    Templates are educational starting points, not approved institutional
                    forms. A download is only shown where a file is actually available.
                  </p>
                </div>
              </div>
            </div>

            <div className="card-surface p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
                What is available
              </h2>
              <ul className="mt-3 space-y-1.5 text-xs text-muted">
                {groups.map((group) => (
                  <li key={group.value}>
                    <span className="font-semibold text-navy-800">{group.label}:</span>{" "}
                    {group.items.length}
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex items-center gap-1.5 text-xs text-navy-700">
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Files are Markdown documents. Open with any text editor.
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-12">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Idea", href: "/idea" },
              { label: "Templates & Resources" },
            ]}
          />
        </div>
        <p className="sr-only">{labelFor(RESOURCE_CATEGORIES, "TEMPLATE")}</p>
      </div>
    </>
  );
}
