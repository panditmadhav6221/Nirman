import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ClipboardCheck,
  FileText,
  Lightbulb,
  Send,
  Trophy,
} from "lucide-react";
import { ResourceCard } from "@/components/public/cards";
import { Markdown } from "@/components/ui/Markdown";
import { PageHeader } from "@/components/ui/PageHeader";
import { IDEA_NAV } from "@/lib/constants";
import { getPublishedPage, getPublishedResources } from "@/lib/public-data";

export const metadata = {
  title: "Idea Hub",
  description:
    "Validate a startup idea, download planning templates and find competitions and mentorship opportunities.",
};

const icons = [ClipboardCheck, FileText, Trophy, Send];

export default async function IdeaHubPage() {
  const [page, resources] = await Promise.all([
    getPublishedPage("idea"),
    getPublishedResources(),
  ]);
  if (!page) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Idea Hub"
        title={page.title}
        description={page.summary}
        crumbs={[{ label: "Home", href: "/" }, { label: "Idea" }]}
        accent="amber"
      >
        <div className="flex flex-wrap gap-3">
          <Link
            href="/idea/validation"
            className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-navy-950 hover:bg-amber-300"
          >
            Start with validation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/idea/submit"
            className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/10"
          >
            Submit an idea
          </Link>
        </div>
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

          <aside aria-labelledby="idea-tools" className="space-y-4">
            <h2
              id="idea-tools"
              className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800"
            >
              Choose your next step
            </h2>
            {IDEA_NAV.map((item, index) => {
              const Icon = icons[index] ?? Lightbulb;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="card-surface group block p-4 transition-colors hover:border-teal-300 hover:bg-teal-50/40"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-800">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="flex items-center gap-1.5 font-semibold text-navy-900">
                        {item.label}
                        <ArrowRight
                          className="h-3.5 w-3.5 text-navy-300 group-hover:text-teal-700"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted">
                        {item.description}
                      </span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </aside>
        </div>

        <section className="mt-14" aria-labelledby="starter-templates">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">
                Tools
              </p>
              <h2
                id="starter-templates"
                className="mt-1 font-display text-2xl font-bold text-navy-900"
              >
                Starter templates
              </h2>
            </div>
            <Link
              href="/idea/resources"
              className="inline-flex items-center gap-2 text-sm font-bold text-teal-800 hover:underline"
            >
              All templates
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {resources
              .filter((resource) =>
                [
                  "problem-statement-template",
                  "customer-discovery-question-bank",
                  "business-model-canvas",
                ].includes(resource.slug),
              )
              .map((resource) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
          </div>
        </section>

        <nav
          aria-label="Guided journey"
          className="mt-14 rounded-xl border border-line bg-surface p-6"
        >
          <h2 className="font-display text-xl font-bold text-navy-900">
            A suggested journey
          </h2>
          <ol className="mt-4 grid gap-3 text-sm text-navy-800 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/idea/validation", label: "1. Validate the problem", text: "Build an evidence base." },
              { href: "/idea/resources", label: "2. Plan and prototype", text: "Use the working templates." },
              { href: "/idea/opportunities", label: "3. Find support", text: "Check verified opportunities." },
              { href: "/idea/submit", label: "4. Share your idea", text: "Submit it for review, if you choose." },
            ].map((step) => (
              <li key={step.href}>
                <Link
                  href={step.href}
                  className="block rounded-lg border border-line bg-white p-4 hover:border-teal-300"
                >
                  <span className="font-bold text-navy-900">{step.label}</span>
                  <span className="mt-1 block text-xs text-muted">{step.text}</span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </>
  );
}
