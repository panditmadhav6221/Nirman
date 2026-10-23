import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { getCurrentUser } from "@/lib/auth";

export const metadata = {
  title: "Admin login",
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await getCurrentUser();
  if (user) redirect("/admin/dashboard");

  const params = await searchParams;
  const next = typeof params.next === "string" ? params.next : "/admin/dashboard";
  const error = typeof params.error === "string" ? params.error : undefined;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-white to-slate-50 px-4">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-800">
            Incubation Cell
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-navy-900">
            Administrator login
          </h1>
          <p className="mt-2 text-sm text-muted">
            Sign in with an authorised account. Sessions expire after 8 hours.
          </p>
        </div>
        <LoginForm next={next} error={error} />
        <p className="mt-4 text-center text-xs text-muted">
          This area is restricted to authorised personnel only.
        </p>
      </div>
    </div>
  );
}
