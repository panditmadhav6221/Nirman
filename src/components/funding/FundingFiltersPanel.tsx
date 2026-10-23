"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { RotateCcw, Search } from "lucide-react";
import { labelClass } from "@/lib/ui";

type Option = { value: string; label: string };

type Props = {
  filters: Record<string, string | undefined>;
  stages: readonly Option[];
  categories: readonly Option[];
  sectors: readonly Option[];
  statuses: readonly string[];
};

export function FundingFiltersPanel({ filters, stages, categories, sectors, statuses }: Props) {
  const router = useRouter();
  const [q, setQ] = useState(filters.q ?? "");
  const [stage, setStage] = useState(filters.stage ?? "");
  const [category, setCategory] = useState(filters.category ?? "");
  const [sector, setSector] = useState(filters.sector ?? "");
  const [status, setStatus] = useState(filters.status ?? "");

  function apply() {
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (stage) params.set("stage", stage);
    if (category) params.set("category", category);
    if (sector) params.set("sector", sector);
    if (status) params.set("status", status);
    router.push(params.toString() ? `/funding?${params.toString()}` : "/funding");
  }

  function reset() {
    setQ("");
    setStage("");
    setCategory("");
    setSector("");
    setStatus("");
    router.push("/funding");
  }

  return (
    <aside className="card-surface h-fit p-5">
      <h2 className="text-sm font-bold uppercase tracking-wide text-navy-900">Filters</h2>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          apply();
        }}
        className="mt-4 space-y-4"
      >
        <div>
          <label htmlFor="funding-q" className={labelClass}>
            Search
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-navy-400" aria-hidden="true" />
            <input
              id="funding-q"
              className="input-base pl-9"
              placeholder="Title, organization, keyword"
              value={q}
              onChange={(event) => setQ(event.target.value)}
            />
          </div>
        </div>

        <div>
          <label htmlFor="funding-stage" className={labelClass}>
            Stage
          </label>
          <select
            id="funding-stage"
            className="input-base"
            value={stage}
            onChange={(event) => setStage(event.target.value)}
          >
            <option value="">Any stage</option>
            {stages.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="funding-category" className={labelClass}>
            Category
          </label>
          <select
            id="funding-category"
            className="input-base"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">Any category</option>
            {categories.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="funding-sector" className={labelClass}>
            Sector
          </label>
          <select
            id="funding-sector"
            className="input-base"
            value={sector}
            onChange={(event) => setSector(event.target.value)}
          >
            <option value="">Any sector</option>
            {sectors.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="funding-status" className={labelClass}>
            Application status
          </label>
          <select
            id="funding-status"
            className="input-base"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="">Any status</option>
            {statuses.map((item) => (
              <option key={item} value={item}>
                {item.replace(/_/g, " ")}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
          >
            Apply filters
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-lg border border-navy-200 px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-navy-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </button>
        </div>
      </form>
      <p className="mt-4 text-xs leading-relaxed text-muted">
        Results are filtered server-side. Empty results are shown honestly if no matches
        exist.
      </p>
    </aside>
  );
}
