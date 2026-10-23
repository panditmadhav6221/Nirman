import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";

type Accent = "navy" | "amber" | "blue" | "teal";

const accentClass: Record<Accent, string> = {
  navy: "from-navy-950 to-navy-800",
  amber: "from-navy-950 via-navy-900 to-amber-900",
  blue: "from-navy-950 via-navy-900 to-blue-900",
  teal: "from-navy-950 via-navy-900 to-teal-900",
};

export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
  accent = "navy",
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  crumbs: Crumb[];
  accent?: Accent;
  children?: ReactNode;
}) {
  return (
    <header>
      <div className="border-b border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
        </div>
      </div>
      <div className={`bg-gradient-to-br ${accentClass[accent]} text-white`}>
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-300">
            {eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl text-3xl font-bold leading-tight sm:text-4xl">
            {title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-navy-100">
            {description}
          </p>
          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </header>
  );
}
