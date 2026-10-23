/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type {
  IdeaOpportunity,
  LeadershipProfile,
  Opportunity,
  Resource,
} from "@prisma/client";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Download,
  FileText,
  FileX2,
  Landmark,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { DemoBadge, StatusBadge } from "@/components/ui/StatusBadge";
import {
  APPLICATION_STATUS_LABELS,
  FUNDING_CATEGORIES,
  RESOURCE_CATEGORIES,
  STARTUP_STAGES,
  SECTORS,
  labelFor,
} from "@/lib/constants";
import { formatDate, truncate } from "@/lib/format";
import type { SearchResult } from "@/lib/public-data";
import { publicFileExists } from "@/lib/files";
import { cn, fundingCategoryLabels } from "@/lib/ui";

const accents = {
  amber: {
    bar: "bg-amber-500",
    badge: "bg-amber-50 text-amber-900 border-amber-200",
    icon: "bg-amber-50 text-amber-800",
    link: "text-amber-800",
  },
  blue: {
    bar: "bg-blue-600",
    badge: "bg-blue-50 text-blue-900 border-blue-200",
    icon: "bg-blue-50 text-blue-800",
    link: "text-blue-800",
  },
  teal: {
    bar: "bg-teal-600",
    badge: "bg-teal-50 text-teal-900 border-teal-200",
    icon: "bg-teal-50 text-teal-800",
    link: "text-teal-800",
  },
} as const;

export function ServiceCard({
  accent,
  eyebrow,
  title,
  description,
  href,
  bullets,
}: {
  accent: keyof typeof accents;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  bullets: string[];
}) {
  const a = accents[accent];
  return (
    <article className="card-surface group relative flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md">
      <div className={cn("h-1.5 w-full", a.bar)} aria-hidden="true" />
      <div className="flex flex-1 flex-col p-6">
        <span
          className={cn(
            "inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold uppercase tracking-wide",
            a.badge,
          )}
        >
          {eyebrow}
        </span>
        <h3 className="mt-4 font-display text-2xl font-bold text-navy-900">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
        <ul className="mt-4 space-y-2 text-sm text-navy-800">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex gap-2">
              <CheckCircle2
                className={cn("mt-0.5 h-4 w-4 shrink-0", a.link)}
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
        <Link
          href={href}
          className={cn(
            "mt-6 inline-flex items-center gap-2 text-sm font-bold hover:underline",
            a.link,
          )}
        >
          Open {title}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function LeadershipCard({ profile }: { profile: LeadershipProfile }) {
  const initials = profile.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <article className="card-surface h-full overflow-hidden">
      <div className="flex items-start gap-4 p-5">
        {profile.imageUrl ? (
          <img
            src={profile.imageUrl}
            alt={`Approved portrait of ${profile.name}`}
            width={96}
            height={96}
            className="h-20 w-20 shrink-0 rounded-lg object-cover"
          />
        ) : (
          <div
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-navy-100 font-display text-xl font-bold text-navy-800"
            aria-hidden="true"
          >
            {initials || "IC"}
          </div>
        )}
        <div className="min-w-0">
          <h3 className="font-display text-lg font-bold leading-snug text-navy-900">
            {profile.name}
          </h3>
          <p className="mt-1 text-sm font-semibold text-teal-800">{profile.designation}</p>
        </div>
      </div>
      <p className="border-t border-line px-5 py-4 text-sm leading-relaxed text-muted">
        {truncate(profile.biography, 260)}
      </p>
    </article>
  );
}

export function ResourceCard({ resource }: { resource: Resource }) {
  const available = publicFileExists(resource.filePath);
  return (
    <article className="card-surface flex h-full flex-col p-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full border border-navy-200 bg-navy-50 px-2.5 py-0.5 text-xs font-semibold text-navy-800">
          {labelFor(RESOURCE_CATEGORIES, resource.category)}
        </span>
        <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-900">
          {labelFor(STARTUP_STAGES, resource.stage)}
        </span>
      </div>
      <div className="mt-4 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface text-navy-700">
          <FileText className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-semibold leading-snug text-navy-900">{resource.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {resource.description}
          </p>
        </div>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-2 text-xs text-muted">
        <div>
          <dt className="font-semibold text-navy-700">Owner</dt>
          <dd className="mt-0.5">{resource.owner ?? "Not stated"}</dd>
        </div>
        <div>
          <dt className="font-semibold text-navy-700">Updated</dt>
          <dd className="mt-0.5">{formatDate(resource.lastUpdatedAt)}</dd>
        </div>
      </dl>
      <div className="mt-auto pt-5">
        {available && resource.filePath ? (
          <a
            href={resource.filePath}
            download
            className="inline-flex items-center gap-2 rounded-lg border border-navy-200 bg-white px-3.5 py-2 text-sm font-semibold text-navy-900 hover:bg-navy-50"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download template
            <span className="sr-only">: {resource.title}</span>
          </a>
        ) : (
          <p className="inline-flex items-center gap-2 rounded-lg border border-dashed border-line bg-surface px-3.5 py-2 text-sm font-medium text-muted">
            <FileX2 className="h-4 w-4" aria-hidden="true" />
            File unavailable
          </p>
        )}
      </div>
    </article>
  );
}

export function OpportunityCard({ opportunity }: { opportunity: Opportunity }) {
  return (
    <article className="card-surface flex h-full flex-col p-5">
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={opportunity.applicationStatus} kind="application" />
        {opportunity.isDemo && <DemoBadge />}
      </div>
      <h3 className="mt-3 font-display text-xl font-bold leading-snug text-navy-900">
        <Link href={`/funding/${opportunity.slug}`} className="rounded hover:text-teal-800">
          {opportunity.title}
        </Link>
      </h3>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-teal-800">
        {fundingCategoryLabels[opportunity.category] ?? opportunity.category}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {truncate(opportunity.summary, 190)}
      </p>
      <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-xs text-muted">
        <div>
          <dt className="font-semibold text-navy-700">Stage</dt>
          <dd>{labelFor(STARTUP_STAGES, opportunity.stage)}</dd>
        </div>
        <div>
          <dt className="font-semibold text-navy-700">Sector</dt>
          <dd>{labelFor(SECTORS, opportunity.sector)}</dd>
        </div>
        <div>
          <dt className="font-semibold text-navy-700">Deadline</dt>
          <dd>{formatDate(opportunity.deadline)}</dd>
        </div>
        <div>
          <dt className="font-semibold text-navy-700">Last verified</dt>
          <dd>{formatDate(opportunity.lastVerifiedAt, "Not verified")}</dd>
        </div>
      </dl>
      <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
        <Link
          href={`/funding/${opportunity.slug}`}
          className="inline-flex items-center gap-2 text-sm font-bold text-teal-800 hover:text-teal-900 hover:underline"
        >
          View details
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        {opportunity.isDemo && (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-fuchsia-800">
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
            Not live
          </span>
        )}
      </div>
    </article>
  );
}

export function IdeaOpportunityCard({ opportunity }: { opportunity: IdeaOpportunity }) {
  return (
    <article className="card-surface flex h-full flex-col p-5">
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={opportunity.applicationStatus} kind="application" />
        {opportunity.isDemo && <DemoBadge />}
      </div>
      <h3 className="mt-3 font-display text-xl font-bold leading-snug text-navy-900">
        {opportunity.title}
      </h3>
      <p className="mt-1 text-sm font-semibold text-teal-800">{opportunity.organizer}</p>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {truncate(opportunity.description, 230)}
      </p>
      <dl className="mt-4 grid gap-2 text-xs text-muted sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-navy-700">Applications close</dt>
          <dd>{formatDate(opportunity.endDate)}</dd>
        </div>
        <div>
          <dt className="font-semibold text-navy-700">Last verified</dt>
          <dd>{formatDate(opportunity.lastVerifiedAt, "Not verified")}</dd>
        </div>
      </dl>
      <div className="mt-auto pt-4">
        {opportunity.applicationUrl && !opportunity.isDemo ? (
          <a
            href={opportunity.applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-teal-800 hover:underline"
          >
            Official application page
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : (
          <p className="inline-flex items-center gap-2 text-sm font-medium text-muted">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            Official application link not available
          </p>
        )}
      </div>
    </article>
  );
}

export function SearchResultCard({ result }: { result: SearchResult }) {
  const icon =
    result.type === "Funding" ? (
      <Landmark className="h-5 w-5" aria-hidden="true" />
    ) : result.type === "Template" ? (
      <FileText className="h-5 w-5" aria-hidden="true" />
    ) : (
      <Sparkles className="h-5 w-5" aria-hidden="true" />
    );

  return (
    <article className="card-surface p-5">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface text-navy-700">
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wide text-teal-800">
            {result.type}
            {result.meta ? ` · ${result.meta}` : ""}
          </p>
          <h3 className="mt-1 font-semibold leading-snug text-navy-900">
            <Link href={result.href} className="rounded hover:text-teal-800 hover:underline">
              {result.title}
            </Link>
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {truncate(result.description, 210)}
          </p>
        </div>
      </div>
    </article>
  );
}

export function FundingStatusLegend() {
  return (
    <div className="flex flex-wrap gap-2 text-xs text-muted">
      {Object.entries(APPLICATION_STATUS_LABELS).map(([status, label]) => (
        <StatusBadge key={status} status={status} kind="application" />
      ))}
      <span className="sr-only">{FUNDING_CATEGORIES.length} funding categories</span>
      <span className="sr-only">{labelFor(STARTUP_STAGES, "ANY")}</span>
    </div>
  );
}
