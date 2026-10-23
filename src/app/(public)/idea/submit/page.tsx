import Link from "next/link";
import { AlertTriangle, LockKeyhole, ShieldCheck } from "lucide-react";
import { SubmissionForm } from "@/components/idea/SubmissionForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata = {
  title: "Submit an Idea",
  description:
    "Share a startup idea securely with the Incubation Cell. Submissions receive a reference ID after they are saved.",
};

export default function SubmitIdeaPage() {
  return (
    <>
      <PageHeader
        eyebrow="Idea Hub"
        title="Submit an idea"
        description="Share a problem you want to work on with the Incubation Cell. Submitting is optional and does not guarantee review, support or funding."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Idea", href: "/idea" },
          { label: "Submit an Idea" },
        ]}
        accent="amber"
      />

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-bold">Pilot workflow pending formal approval</p>
            <p className="mt-1 leading-relaxed">
              This form is implemented and saves submissions securely to the site database.
              The review and response process is a pilot until the college approves a formal
              submission policy. Do not include confidential third-party information.
            </p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
          <SubmissionForm />

          <aside className="space-y-5">
            <div className="card-surface p-5">
              <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">
                What happens next
              </h2>
              <ol className="mt-3 space-y-3 text-sm leading-relaxed text-muted">
                <li>
                  <span className="font-semibold text-navy-900">1. Saved securely.</span>{" "}
                  Your submission is stored in the site database and receives a reference ID.
                </li>
                <li>
                  <span className="font-semibold text-navy-900">2. Authorised review.</span>{" "}
                  Only approved administrators can open the submission and any uploaded file.
                </li>
                <li>
                  <span className="font-semibold text-navy-900">3. Possible follow-up.</span>{" "}
                  If the pilot process is operating, the cell may contact you using the email
                  you provide.
                </li>
              </ol>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                There is no guaranteed response time while the workflow awaits approval.
              </p>
            </div>

            <div className="rounded-lg border border-line bg-surface p-5 text-sm">
              <h2 className="flex items-center gap-2 font-bold text-navy-900">
                <LockKeyhole className="h-4 w-4 text-teal-700" aria-hidden="true" />
                Privacy and IP
              </h2>
              <p className="mt-2 leading-relaxed text-muted">
                Submitting does not create a confidential relationship or protect
                intellectual property. Read the{" "}
                <Link href="/privacy" className="font-semibold text-teal-800 underline">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link href="/terms" className="font-semibold text-teal-800 underline">
                  Terms
                </Link>
                . For formal IP protection, consult a qualified professional.
              </p>
            </div>

            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-muted">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
              <p>
                Duplicate protection, rate limiting and server-side validation are enabled.
                A failure message is shown if the database save does not complete.
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-10">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Idea", href: "/idea" },
              { label: "Submit an Idea" },
            ]}
          />
        </div>
      </div>
    </>
  );
}
