import Link from "next/link";
import { notFound } from "next/navigation";
import { Mail, MapPin, PhoneCall } from "lucide-react";
import { Markdown } from "@/components/ui/Markdown";
import { PageHeader } from "@/components/ui/PageHeader";
import { getProfile, getPublishedPage } from "@/lib/public-data";

export const metadata = {
  title: "Contact",
  description: "Contact details for the Incubation Cell (pending institutional verification).",
};

export default async function ContactPage() {
  const [page, profile] = await Promise.all([
    getPublishedPage("contact"),
    getProfile(),
  ]);
  if (!page) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={page.title}
        description={page.summary}
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        accent="teal"
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <Markdown>{page.content}</Markdown>
            {page.verificationNote && (
              <p className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
                <strong>Verification note:</strong> {page.verificationNote}
              </p>
            )}
            <div className="mt-8 rounded-lg border border-line bg-surface p-4 text-sm text-muted">
              <p>
                This is an educational resource site. For official notices, always use the
                college&apos;s published channels once they are provided.
              </p>
            </div>
          </div>

          <aside className="space-y-5">
            <div className="card-surface p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
                Incubation Cell
              </h2>
              <ul className="mt-3 space-y-3 text-sm text-navy-800">
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <a href={`mailto:${profile.contactEmail}`} className="underline">
                      {profile.contactEmail}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p>{profile.contactPhone}</p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="leading-relaxed">{profile.address}</p>
                  </div>
                </li>
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                All details are placeholders until the institution provides approved
                information.
              </p>
            </div>
            <div className="card-surface p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
                Quick links
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link href="/idea/submit" className="hover:text-teal-800 hover:underline">
                    Submit an idea
                  </Link>
                </li>
                <li>
                  <Link href="/funding" className="hover:text-teal-800 hover:underline">
                    Browse funding
                  </Link>
                </li>
                <li>
                  <Link href="/registration" className="hover:text-teal-800 hover:underline">
                    Registration guide
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
