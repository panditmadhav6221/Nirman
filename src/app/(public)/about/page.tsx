import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Users,
} from "lucide-react";
import { LeadershipCard } from "@/components/public/cards";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProfile, getPublishedLeadership } from "@/lib/public-data";
import { btnPrimary, btnSecondary } from "@/lib/ui";

export const metadata = {
  title: "About",
  description:
    "About the college and its Incubation Cell, including mission, vision, facilities, mentorship and leadership. Placeholder content pending approval.",
};

export default async function AboutPage() {
  const [profile, leadership] = await Promise.all([
    getProfile(),
    getPublishedLeadership(),
  ]);

  const overview = [
    {
      title: "Mission",
      body: profile.mission,
      icon: Compass,
    },
    {
      title: "Vision",
      body: profile.vision,
      icon: Sparkles,
    },
    {
      title: "Facilities",
      body: profile.facilities,
      icon: Building2,
    },
    {
      title: "Mentorship",
      body: profile.mentorship,
      icon: Users,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="About"
        title="The college and its Incubation Cell"
        description="An overview of the Incubation Cell's purpose and the institutional context in which it operates. All college-specific details are clearly labelled placeholders until officially approved."
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <section aria-labelledby="college-profile">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">
              College profile
            </p>
            <h2
              id="college-profile"
              className="mt-2 font-display text-3xl font-bold text-navy-900"
            >
              {profile.name}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-700">
              {profile.description}
            </p>
            <div
              role="note"
              className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950"
            >
              <p className="font-bold">Institutional information pending approval</p>
              <p className="mt-1">{profile.contentNote}</p>
            </div>
          </section>

          <aside className="card-surface h-fit p-5">
            <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
              Official contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-navy-700">
              <li className="flex gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                <span className="break-all">{profile.contactEmail}</span>
              </li>
              <li className="flex gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                <span>{profile.contactPhone}</span>
              </li>
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                <span>{profile.address}</span>
              </li>
            </ul>
            <p className="mt-4 rounded bg-surface p-3 text-xs leading-relaxed text-muted">
              Contact details are placeholders. Do not use them for official correspondence
              until verified.
            </p>
            <Link href="/contact" className={`${btnSecondary} mt-4 w-full`}>
              Contact page
            </Link>
          </aside>
        </div>

        <section aria-labelledby="cell-purpose" className="mt-14">
          <SectionHeading
            id="cell-purpose"
            eyebrow="Incubation Cell"
            title="What this resource centre is for"
            description="The cell supports students and early founders by making the early startup journey more legible: testing ideas, understanding legal steps and finding credible funding information."
          />
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {overview.map((item) => (
              <article key={item.title} className="card-surface p-5">
                <div className="flex items-center gap-2">
                  <item.icon className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  <h3 className="text-sm font-bold uppercase tracking-wide text-navy-900">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
                <p className="mt-3 text-[11px] font-semibold text-amber-800">
                  Placeholder — pending institutional verification
                </p>
              </article>
            ))}
            <article className="card-surface p-5 sm:col-span-2">
              <h3 className="text-sm font-bold uppercase tracking-wide text-navy-900">
                Activities and achievements
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{profile.activities}</p>
              <p className="mt-3 text-[11px] font-semibold text-amber-800">
                No events, facilities or outcomes are claimed until verified.
              </p>
            </article>
          </div>
        </section>

        <section aria-labelledby="leadership" className="mt-14">
          <SectionHeading
            id="leadership"
            eyebrow="Leadership"
            title="Approved profiles only"
            description="Profiles are published here only after the college supplies and approves the name, designation, biography and photograph. Empty profiles are not published."
          />
          {leadership.length > 0 ? (
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {leadership.map((leader) => (
                <LeadershipCard key={leader.id} profile={leader} />
              ))}
            </div>
          ) : (
            <div className="mt-7">
              <EmptyState
                icon={<Users className="h-5 w-5" aria-hidden="true" />}
                title="No approved leadership profiles yet"
                description="The Incubation Cell has not supplied approved leadership identities. Placeholder names and photographs are intentionally withheld."
                action={
                  <Link href="/contact" className={btnSecondary}>
                    Contact the cell
                  </Link>
                }
              />
            </div>
          )}
        </section>

        <section className="mt-14 rounded-xl bg-navy-900 px-6 py-8 text-white sm:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold">Questions about the cell?</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-200">
                Use the contact page for approved channels, or start with the resource hubs to
                understand the support available.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-500 px-5 py-2.5 text-sm font-bold text-navy-950 hover:bg-teal-400"
              >
                Contact
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/idea" className={btnPrimary}>
                Explore Idea Hub
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
