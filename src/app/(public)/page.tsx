import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Lightbulb,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { OpportunityCard, ServiceCard } from "@/components/public/cards";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedOpportunities, getProfile, getPublishedLeadership } from "@/lib/public-data";
import { btnPrimary, btnSecondary } from "@/lib/ui";

export const metadata = {
  title: "Home",
  description:
    "Explore idea validation, business registration and funding resources from the college Incubation Cell.",
};

export default async function HomePage() {
  const [profile, leadership, featured] = await Promise.all([
    getProfile(),
    getPublishedLeadership(),
    getFeaturedOpportunities(3),
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div
          className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-8 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-200">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Editable placeholder content — pending institutional approval
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              {profile.heroHeadline}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-200">
              {profile.heroDescription}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/idea"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-500 px-6 py-3 text-sm font-bold text-navy-950 transition-colors hover:bg-teal-400"
              >
                Explore startup resources
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                Learn about the Incubation Cell
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy-200">
              <li className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-300" aria-hidden="true" />
                Evidence-first guides
              </li>
              <li className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-teal-300" aria-hidden="true" />
                Source-verified records
              </li>
              <li className="inline-flex items-center gap-2">
                <Users className="h-4 w-4 text-teal-300" aria-hidden="true" />
                Student-focused
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-2 backdrop-blur">
            <div className="rounded-xl bg-white p-5 text-ink">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">
                Three starting points
              </p>
              <ul className="mt-4 divide-y divide-line">
                {[
                  {
                    href: "/idea",
                    icon: Lightbulb,
                    title: "Have an idea?",
                    text: "Test the problem before you build.",
                    accent: "bg-amber-50 text-amber-800",
                  },
                  {
                    href: "/registration",
                    icon: Building2,
                    title: "Ready to register?",
                    text: "Understand structures and documents.",
                    accent: "bg-blue-50 text-blue-800",
                  },
                  {
                    href: "/funding",
                    icon: Wallet,
                    title: "Looking for funding?",
                    text: "Search records and verify the source.",
                    accent: "bg-teal-50 text-teal-800",
                  },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center gap-3 rounded-lg px-1 py-3.5 hover:bg-surface"
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${item.accent}`}
                      >
                        <item.icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold text-navy-900">
                          {item.title}
                        </span>
                        <span className="block text-xs text-muted">{item.text}</span>
                      </span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-navy-300 transition-transform group-hover:translate-x-0.5 group-hover:text-teal-700"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-2 rounded-lg bg-surface px-3 py-2 text-[11px] leading-relaxed text-muted">
                {profile.contentNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Leadership"
              title="Institutional guidance"
              description="Approved profiles of college leaders and Incubation Cell officials will appear here. Unapproved or incomplete profiles are not shown."
            />
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-bold text-teal-800 hover:underline"
            >
              About the cell
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          {leadership.length > 0 ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {leadership.map((leader) => (
                <article key={leader.id} className="card-surface overflow-hidden">
                  <div className="border-b border-line bg-surface px-5 py-4">
                    <h3 className="font-display text-lg font-bold text-navy-900">
                      {leader.name}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-teal-800">
                      {leader.designation}
                    </p>
                  </div>
                  <p className="px-5 py-4 text-sm leading-relaxed text-muted">
                    {leader.biography}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8">
              <EmptyState
                icon={<Users className="h-5 w-5" aria-hidden="true" />}
                title="Leadership profiles pending approval"
                description="No approved names, designations or photographs have been supplied. Rather than publish placeholder identities, this section remains empty until the college provides verified profiles."
                action={
                  <Link href="/contact" className={btnSecondary}>
                    Contact the Incubation Cell
                  </Link>
                }
              />
            </div>
          )}
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Resource hubs"
            title="Practical help at each stage"
            description="Three connected hubs cover the questions student founders ask most often. Each links to detailed, caveated guidance rather than generic inspiration."
            align="center"
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <ServiceCard
              accent="amber"
              eyebrow="Idea"
              title="Idea Hub"
              description="Validate a problem, understand users and build the smallest useful test before investing time in a full product."
              href="/idea"
              bullets={[
                "Structured validation guide",
                "Business Model Canvas and templates",
                "Competitions and mentorship listings",
              ]}
            />
            <ServiceCard
              accent="blue"
              eyebrow="Registration"
              title="Registration Hub"
              description="Compare business structures and understand the incorporation and Startup India recognition journey."
              href="/registration"
              bullets={[
                "Structure comparison",
                "Incorporation orientation",
                "Document preparation checklist",
              ]}
            />
            <ServiceCard
              accent="teal"
              eyebrow="Funding"
              title="Funding Hub"
              description="Search funding records by stage, type and sector, with verification status and official sources shown clearly."
              href="/funding"
              bullets={[
                "Searchable, filterable directory",
                "Verification and last-checked dates",
                "Application preparation resources",
              ]}
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <SectionHeading
                eyebrow="About the cell"
                title="A resource centre built for careful decisions"
                description="This MVP prioritises accurate, source-based guidance over promotional claims. Institutional details will be added only after approval."
              />
              <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
                <p className="font-bold">Content status</p>
                <p className="mt-1 leading-relaxed">{profile.contentNote}</p>
              </div>
              <Link href="/about" className={`${btnPrimary} mt-6`}>
                Read the full overview
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { title: "Mission", body: profile.mission, icon: Compass },
                { title: "Vision", body: profile.vision, icon: Lightbulb },
                { title: "Facilities", body: profile.facilities, icon: Building2 },
                { title: "Mentorship", body: profile.mentorship, icon: Users },
              ].map((item) => (
                <div key={item.title} className="card-surface p-5">
                  <div className="flex items-center gap-2">
                    <item.icon className="h-4 w-4 text-teal-700" aria-hidden="true" />
                    <h3 className="text-sm font-bold uppercase tracking-wide text-navy-900">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
                  <p className="mt-3 text-[11px] font-medium text-amber-800">
                    Placeholder — pending approval
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Funding directory"
              title="Featured records"
              description="These records come from the database and are clearly labelled. Demonstration records are not live opportunities."
            />
            <Link
              href="/funding"
              className="inline-flex items-center gap-2 text-sm font-bold text-teal-800 hover:underline"
            >
              Search all funding records
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <DemoNotice className="mt-6" />
          {featured.length > 0 ? (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featured.map((opportunity) => (
                <OpportunityCard key={opportunity.id} opportunity={opportunity} />
              ))}
            </div>
          ) : (
            <div className="mt-6">
              <EmptyState
                title="No funding records published yet"
                description="Records will appear here once they are added and published by an authorised administrator."
                action={
                  <Link href="/funding" className={btnSecondary}>
                    Open funding hub
                  </Link>
                }
              />
            </div>
          )}
        </div>
      </section>

      <section className="bg-navy-900 py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-300">
              Ready to take the next step?
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
              Start with the problem, not the pitch.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-navy-200">
              Use the validation guide to decide what to test next — or share an idea with
              the Incubation Cell through the secure submission form.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/idea/validation"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-500 px-5 py-3 text-sm font-bold text-navy-950 hover:bg-teal-400"
            >
              Read the validation guide
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/idea/submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
            >
              Submit an idea
            </Link>
          </div>
        </div>
      </section>

      <div className="bg-white py-4">
        <p className="mx-auto flex max-w-6xl items-center gap-2 px-4 text-xs text-muted sm:px-6 lg:px-8">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          {profile.address} · {profile.contactEmail} · {profile.contactPhone}
        </p>
      </div>
    </>
  );
}
