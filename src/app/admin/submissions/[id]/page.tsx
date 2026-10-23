import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { formatDateTime } from "@/lib/format";
import { SUBMISSION_STATUS_LABELS } from "@/lib/constants";

export default async function AdminSubmissionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const submission = await prisma.submission.findUnique({ where: { id } });
  if (!submission) notFound();

  return (
    <div className="max-w-4xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <Link href="/admin/submissions" className="text-sm text-teal-800 hover:underline">← Back to submissions</Link>
          <h1 className="mt-2 font-display text-2xl font-bold text-navy-900">Submission {submission.referenceId}</h1>
          <p className="mt-1 text-sm text-muted">Submitted {formatDateTime(submission.createdAt)}</p>
        </div>
      </div>
      <div className="card-surface divide-y divide-line">
        <div className="p-5">
          <h2 className="font-semibold text-navy-900">Submitter</h2>
          <dl className="mt-3 grid gap-2 sm:grid-cols-2 text-sm">
            <div><dt className="text-xs uppercase text-muted">Name</dt><dd className="text-navy-900">{submission.name}</dd></div>
            <div><dt className="text-xs uppercase text-muted">Email</dt><dd className="text-navy-900">{submission.email}</dd></div>
            <div><dt className="text-xs uppercase text-muted">Department</dt><dd className="text-navy-900">{submission.department}</dd></div>
            <div><dt className="text-xs uppercase text-muted">Academic year</dt><dd className="text-navy-900">{submission.academicYear}</dd></div>
          </dl>
        </div>
        <div className="p-5">
          <h2 className="font-semibold text-navy-900">Idea</h2>
          <div className="mt-3 space-y-3 text-sm">
            <div><p className="text-xs uppercase text-muted">Title</p><p className="mt-1 text-navy-900">{submission.ideaTitle}</p></div>
            <div><p className="text-xs uppercase text-muted">Problem</p><p className="mt-1 whitespace-pre-wrap text-navy-800">{submission.problemStatement}</p></div>
            <div><p className="text-xs uppercase text-muted">Solution</p><p className="mt-1 whitespace-pre-wrap text-navy-800">{submission.proposedSolution}</p></div>
            <div><p className="text-xs uppercase text-muted">Target users</p><p className="mt-1 whitespace-pre-wrap text-navy-800">{submission.targetUsers}</p></div>
          </div>
        </div>
        <div className="p-5">
          <h2 className="font-semibold text-navy-900">Files & status</h2>
          <dl className="mt-3 grid gap-2 sm:grid-cols-2 text-sm">
            <div><dt className="text-xs uppercase text-muted">Status</dt><dd className="text-navy-900">{SUBMISSION_STATUS_LABELS[submission.status] ?? submission.status}</dd></div>
            <div><dt className="text-xs uppercase text-muted">Pitch deck</dt><dd className="text-navy-900">{submission.filePath ? submission.originalFileName || "Available (private)" : "None"}</dd></div>
          </dl>
          {submission.filePath && (
            <p className="mt-3 text-xs text-muted">Stored at: {submission.filePath} (private storage, not publicly accessible)</p>
          )}
        </div>
      </div>
    </div>
  );
}
