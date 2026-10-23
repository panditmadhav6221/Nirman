import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { formatDateTime } from "@/lib/format";
import { SUBMISSION_STATUS_LABELS } from "@/lib/constants";

export default async function AdminSubmissionsPage() {
  await requireAdmin();
  const submissions = await prisma.submission.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-navy-900">Idea submissions</h1>
      <p className="mt-1 text-sm text-muted">Review pilot submissions. Files are stored privately.</p>
      <div className="mt-6 overflow-x-auto card-surface">
        <table className="w-full text-sm">
          <thead className="bg-surface">
            <tr>
              <th className="px-4 py-2 text-left font-semibold text-navy-800">Reference</th>
              <th className="px-4 py-2 text-left font-semibold text-navy-800">Idea</th>
              <th className="px-4 py-2 text-left font-semibold text-navy-800">Submitter</th>
              <th className="px-4 py-2 text-left font-semibold text-navy-800">Status</th>
              <th className="px-4 py-2 text-left font-semibold text-navy-800">Submitted</th>
              <th className="px-4 py-2 text-left font-semibold text-navy-800">File</th>
              <th className="px-4 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {submissions.map((submission) => (
              <tr key={submission.id} className="border-t border-line">
                <td className="px-4 py-3 font-mono text-xs">{submission.referenceId}</td>
                <td className="px-4 py-3">
                  <p className="font-semibold text-navy-900">{submission.ideaTitle}</p>
                  <p className="mt-0.5 text-xs text-muted">{submission.department} · {submission.academicYear}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="text-navy-900">{submission.name}</p>
                  <p className="mt-0.5 text-xs text-muted">{submission.email}</p>
                </td>
                <td className="px-4 py-3">{SUBMISSION_STATUS_LABELS[submission.status] ?? submission.status}</td>
                <td className="px-4 py-3 text-xs text-muted">{formatDateTime(submission.createdAt)}</td>
                <td className="px-4 py-3 text-xs text-muted">{submission.filePath ? "Yes" : "No"}</td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/submissions/${submission.id}`} className="rounded-lg border border-navy-200 px-3 py-1.5 text-xs font-semibold hover:bg-navy-50">View</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
