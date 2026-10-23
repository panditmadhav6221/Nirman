import { AlertTriangle } from "lucide-react";
import { DEMO_NOTICE } from "@/lib/constants";

export function DemoNotice({ className = "" }: { className?: string }) {
  return (
    <div
      role="note"
      className={`flex gap-3 rounded-lg border border-fuchsia-200 bg-fuchsia-50 p-4 text-sm text-fuchsia-950 ${className}`}
    >
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <div>
        <p className="font-bold">This is not a live opportunity</p>
        <p className="mt-1 leading-relaxed">{DEMO_NOTICE}</p>
      </div>
    </div>
  );
}
