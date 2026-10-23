import {
  AlertTriangle,
  Archive,
  CheckCircle2,
  Clock3,
  CircleDot,
  PauseCircle,
  PenLine,
  XCircle,
} from "lucide-react";
import {
  APPLICATION_STATUS_LABELS,
  PUBLICATION_STATUS_LABELS,
  SUBMISSION_STATUS_LABELS,
  VERIFICATION_STATUS_LABELS,
} from "@/lib/constants";
import { cn } from "@/lib/ui";

type Kind = "application" | "verification" | "publication" | "submission";

const labels: Record<Kind, Record<string, string>> = {
  application: APPLICATION_STATUS_LABELS,
  verification: VERIFICATION_STATUS_LABELS,
  publication: PUBLICATION_STATUS_LABELS,
  submission: SUBMISSION_STATUS_LABELS,
};

const tones: Record<string, string> = {
  OPEN: "border-emerald-300 bg-emerald-50 text-emerald-900",
  UPCOMING: "border-sky-300 bg-sky-50 text-sky-900",
  CLOSED: "border-slate-300 bg-slate-100 text-slate-700",
  PAUSED: "border-amber-300 bg-amber-50 text-amber-900",
  ARCHIVED: "border-slate-300 bg-slate-100 text-slate-700",
  NEEDS_VERIFICATION: "border-amber-300 bg-amber-50 text-amber-900",
  VERIFIED: "border-emerald-300 bg-emerald-50 text-emerald-900",
  DRAFT: "border-amber-300 bg-amber-50 text-amber-900",
  PUBLISHED: "border-emerald-300 bg-emerald-50 text-emerald-900",
  NEW: "border-sky-300 bg-sky-50 text-sky-900",
  UNDER_REVIEW: "border-amber-300 bg-amber-50 text-amber-900",
  SHORTLISTED: "border-teal-300 bg-teal-50 text-teal-900",
};

function Icon({ status }: { status: string }) {
  const cls = "h-3.5 w-3.5 shrink-0";
  if (status === "OPEN" || status === "VERIFIED" || status === "PUBLISHED")
    return <CheckCircle2 className={cls} aria-hidden="true" />;
  if (status === "UPCOMING" || status === "NEW")
    return <Clock3 className={cls} aria-hidden="true" />;
  if (status === "CLOSED") return <XCircle className={cls} aria-hidden="true" />;
  if (status === "PAUSED") return <PauseCircle className={cls} aria-hidden="true" />;
  if (status === "ARCHIVED") return <Archive className={cls} aria-hidden="true" />;
  if (status === "NEEDS_VERIFICATION" || status === "UNDER_REVIEW")
    return <AlertTriangle className={cls} aria-hidden="true" />;
  if (status === "DRAFT") return <PenLine className={cls} aria-hidden="true" />;
  return <CircleDot className={cls} aria-hidden="true" />;
}

export function StatusBadge({
  status,
  kind = "application",
  className,
}: {
  status: string;
  kind?: Kind;
  className?: string;
}) {
  const label = labels[kind][status] ?? status.replaceAll("_", " ").toLowerCase();
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        tones[status] ?? "border-line bg-surface text-navy-800",
        className,
      )}
    >
      <Icon status={status} />
      {label}
    </span>
  );
}

export function DemoBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-fuchsia-300 bg-fuchsia-50 px-2.5 py-0.5 text-xs font-semibold text-fuchsia-900",
        className,
      )}
    >
      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
      Demonstration record
    </span>
  );
}
