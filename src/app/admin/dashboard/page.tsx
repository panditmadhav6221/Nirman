import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export default async function AdminDashboardPage() {
  await requireAdmin();

  const [submissions, publishedPages, opportunities, resources] = await Promise.all([
    prisma.submission.count(),
    prisma.contentPage.count({ where: { status: "PUBLISHED" } }),
    prisma.opportunity.count({ where: { status: "PUBLISHED" } }),
    prisma.resource.count({ where: { status: "PUBLISHED" } }),
  ]);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-navy-900">Dashboard</h1>
      <p className="mt-1 text-sm text-muted">Overview of published content and submissions.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card-surface p-5">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">Submissions</p>
          <p className="mt-2 text-3xl font-bold text-navy-900">{submissions}</p>
        </div>
        <div className="card-surface p-5">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">Published pages</p>
          <p className="mt-2 text-3xl font-bold text-navy-900">{publishedPages}</p>
        </div>
        <div className="card-surface p-5">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">Funding records</p>
          <p className="mt-2 text-3xl font-bold text-navy-900">{opportunities}</p>
        </div>
        <div className="card-surface p-5">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">Resources</p>
          <p className="mt-2 text-3xl font-bold text-navy-900">{resources}</p>
        </div>
      </div>
      <div className="mt-8 card-surface p-5">
        <h2 className="font-semibold text-navy-900">Quick links</h2>
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          <a href="/admin/submissions" className="rounded-lg border border-navy-200 px-3 py-1.5 hover:bg-navy-50">Review submissions</a>
          <a href="/admin/content" className="rounded-lg border border-navy-200 px-3 py-1.5 hover:bg-navy-50">Edit pages</a>
          <a href="/admin/opportunities" className="rounded-lg border border-navy-200 px-3 py-1.5 hover:bg-navy-50">Manage funding</a>
        </div>
      </div>
    </div>
  );
}
