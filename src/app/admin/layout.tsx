import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

export const metadata = {
  title: {
    default: "Admin | Incubation Cell",
    template: "%s | Admin - Incubation Cell",
  },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login?next=/admin/dashboard");

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-bold text-navy-900">Incubation Cell - Admin</p>
            <p className="text-xs text-muted">
              {user.name} · {user.email} · {user.role}
            </p>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <a href="/" className="text-navy-800 hover:underline">
              View site
            </a>
            <form action="/api/admin/logout" method="post">
              <button type="submit" className="rounded-lg border border-navy-200 px-3 py-1.5 font-semibold text-navy-900 hover:bg-navy-50">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <nav className="mb-6 flex flex-wrap gap-2 text-sm">
          <a href="/admin/dashboard" className="rounded-lg border border-navy-200 bg-white px-3 py-1.5 font-semibold text-navy-900 hover:bg-navy-50">Dashboard</a>
          <a href="/admin/submissions" className="rounded-lg border border-navy-200 bg-white px-3 py-1.5 font-semibold text-navy-900 hover:bg-navy-50">Submissions</a>
          <a href="/admin/content" className="rounded-lg border border-navy-200 bg-white px-3 py-1.5 font-semibold text-navy-900 hover:bg-navy-50">Pages</a>
          <a href="/admin/opportunities" className="rounded-lg border border-navy-200 bg-white px-3 py-1.5 font-semibold text-navy-900 hover:bg-navy-50">Funding</a>
          <a href="/admin/idea-opportunities" className="rounded-lg border border-navy-200 bg-white px-3 py-1.5 font-semibold text-navy-900 hover:bg-navy-50">Competitions</a>
          <a href="/admin/resources" className="rounded-lg border border-navy-200 bg-white px-3 py-1.5 font-semibold text-navy-900 hover:bg-navy-50">Resources</a>
          <a href="/admin/leadership" className="rounded-lg border border-navy-200 bg-white px-3 py-1.5 font-semibold text-navy-900 hover:bg-navy-50">Leadership</a>
          <a href="/admin/users" className="rounded-lg border border-navy-200 bg-white px-3 py-1.5 font-semibold text-navy-900 hover:bg-navy-50">Users</a>
          <a href="/admin/settings" className="rounded-lg border border-navy-200 bg-white px-3 py-1.5 font-semibold text-navy-900 hover:bg-navy-50">Settings</a>
        </nav>
        {children}
      </div>
    </div>
  );
}
