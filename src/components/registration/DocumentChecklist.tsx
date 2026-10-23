"use client";

import { useMemo, useState } from "react";
import { CheckSquare, ExternalLink, RotateCcw, Square } from "lucide-react";
import { cn, labelClass } from "@/lib/ui";

type Structure = "ALL" | "COMPANY" | "LLP" | "PARTNERSHIP" | "PROPRIETORSHIP" | "RECOGNITION";

type Doc = {
  id: string;
  name: string;
  purpose: string;
  when: string;
  applicants: string;
  sourceLabel: string;
  sourceUrl?: string;
  appliesTo: Structure[];
};

const structures: { value: Structure; label: string }[] = [
  { value: "ALL", label: "All applicants" },
  { value: "COMPANY", label: "Private limited company" },
  { value: "LLP", label: "LLP" },
  { value: "PARTNERSHIP", label: "Partnership firm" },
  { value: "PROPRIETORSHIP", label: "Sole proprietorship" },
  { value: "RECOGNITION", label: "DPIIT / Startup India recognition" },
];

const documents: Doc[] = [
  {
    id: "pan",
    name: "PAN card",
    purpose: "Identity and tax identification for founders, directors or partners.",
    when: "During director/partner KYC and entity tax registration, as requested.",
    applicants: "Directors, partners, proprietor, subscribers",
    sourceLabel: "MCA / Income Tax Department",
    sourceUrl: "https://www.mca.gov.in/",
    appliesTo: ["COMPANY", "LLP", "PARTNERSHIP", "PROPRIETORSHIP", "RECOGNITION"],
  },
  {
    id: "aadhaar",
    name: "Aadhaar or accepted identity/address proof",
    purpose: "Identity and address verification where the official process requires it.",
    when: "KYC stages of incorporation or registration.",
    applicants: "Directors, partners, proprietor, subscribers",
    sourceLabel: "MCA — verify accepted documents",
    sourceUrl: "https://www.mca.gov.in/",
    appliesTo: ["COMPANY", "LLP", "PARTNERSHIP", "PROPRIETORSHIP", "RECOGNITION"],
  },
  {
    id: "photo",
    name: "Passport-size photograph",
    purpose: "Director/partner KYC and forms where a photograph is requested.",
    when: "At the time of filing the relevant KYC forms.",
    applicants: "Directors, partners, proprietor",
    sourceLabel: "MCA — current form instructions",
    sourceUrl: "https://www.mca.gov.in/",
    appliesTo: ["COMPANY", "LLP", "PARTNERSHIP", "PROPRIETORSHIP"],
  },
  {
    id: "registered-office",
    name: "Registered office address proof",
    purpose: "Evidence of the address proposed as the registered office.",
    when: "During incorporation or registration filing.",
    applicants: "Company, LLP, partnership, proprietor",
    sourceLabel: "MCA — current form instructions",
    sourceUrl: "https://www.mca.gov.in/",
    appliesTo: ["COMPANY", "LLP", "PARTNERSHIP", "PROPRIETORSHIP"],
  },
  {
    id: "noc",
    name: "No-objection certificate from premises owner",
    purpose: "Confirms the applicant may use the premises as a registered office, where required.",
    when: "If the premises are rented or not owned by the applicant, subject to current rules.",
    applicants: "Company, LLP, partnership, proprietor",
    sourceLabel: "MCA — current form instructions",
    sourceUrl: "https://www.mca.gov.in/",
    appliesTo: ["COMPANY", "LLP", "PARTNERSHIP", "PROPRIETORSHIP"],
  },
  {
    id: "rent",
    name: "Rent, lease or ownership document",
    purpose: "Supports the registered office address and occupancy.",
    when: "During incorporation or registration, depending on the premises.",
    applicants: "Company, LLP, partnership, proprietor",
    sourceLabel: "MCA — current form instructions",
    sourceUrl: "https://www.mca.gov.in/",
    appliesTo: ["COMPANY", "LLP", "PARTNERSHIP", "PROPRIETORSHIP"],
  },
  {
    id: "dsc",
    name: "Digital Signature Certificate (DSC)",
    purpose: "Allows authorised signatories to sign electronic filings.",
    when: "Before filing incorporation forms for company or LLP, if required.",
    applicants: "Proposed directors, designated partners or authorised signatories",
    sourceLabel: "MCA / licensed certifying authorities",
    sourceUrl: "https://www.mca.gov.in/",
    appliesTo: ["COMPANY", "LLP"],
  },
  {
    id: "din",
    name: "Director Identification Number / Designated Partner Identification Number",
    purpose: "Identifies directors or designated partners in filings.",
    when: "During incorporation or appointment, subject to current rules.",
    applicants: "Directors / designated partners",
    sourceLabel: "MCA",
    sourceUrl: "https://www.mca.gov.in/",
    appliesTo: ["COMPANY", "LLP"],
  },
  {
    id: "moa",
    name: "Memorandum and Articles of Association",
    purpose: "Defines the company's constitution, objects and internal rules.",
    when: "At incorporation of a company.",
    applicants: "Company",
    sourceLabel: "MCA",
    sourceUrl: "https://www.mca.gov.in/",
    appliesTo: ["COMPANY"],
  },
  {
    id: "llp-agreement",
    name: "LLP agreement",
    purpose: "Sets out partner contributions, profit sharing, management and exit terms.",
    when: "After incorporation and within the period required by current LLP rules.",
    applicants: "LLP",
    sourceLabel: "MCA / LLP Act guidance",
    sourceUrl: "https://www.mca.gov.in/",
    appliesTo: ["LLP"],
  },
  {
    id: "partnership-deed",
    name: "Partnership deed",
    purpose: "Records the terms of the partnership and the partners' agreement.",
    when: "Before or alongside firm registration, as applicable.",
    applicants: "Partnership firm",
    sourceLabel: "State registration authority / professional guidance",
    appliesTo: ["PARTNERSHIP"],
  },
  {
    id: "entity-pan-tan",
    name: "Entity PAN and TAN",
    purpose: "Tax deduction and income-tax identification for the entity.",
    when: "After incorporation or registration, as applicable.",
    applicants: "Company, LLP, partnership, proprietor (as applicable)",
    sourceLabel: "Income Tax Department",
    appliesTo: ["COMPANY", "LLP", "PARTNERSHIP", "PROPRIETORSHIP"],
  },
  {
    id: "startup-details",
    name: "DPIIT recognition narrative and supporting evidence",
    purpose: "Explains the innovation, scalable business model and stage of the entity.",
    when: "When applying for Startup India recognition, per the current official application.",
    applicants: "Eligible company, LLP or registered partnership",
    sourceLabel: "Startup India",
    sourceUrl: "https://www.startupindia.gov.in/",
    appliesTo: ["COMPANY", "LLP", "PARTNERSHIP", "RECOGNITION"],
  },
  {
    id: "startup-docs",
    name: "Documents requested by the recognition application",
    purpose: "Supports the entity and innovation claims made in the application.",
    when: "At application or clarification stage — only what the official portal requests.",
    applicants: "Recognition applicants",
    sourceLabel: "Startup India",
    sourceUrl: "https://www.startupindia.gov.in/",
    appliesTo: ["RECOGNITION"],
  },
  {
    id: "gst",
    name: "GST registration",
    purpose: "Indirect tax registration where the activity or turnover requires it.",
    when: "When liable under current GST rules, or voluntarily where eligible.",
    applicants: "Business entity, depending on activity and thresholds",
    sourceLabel: "GST portal / tax professional",
    appliesTo: ["COMPANY", "LLP", "PARTNERSHIP", "PROPRIETORSHIP"],
  },
  {
    id: "state-registration",
    name: "State-specific registrations (e.g. Shop & Establishment, professional tax)",
    purpose: "Covers state or local obligations that may apply to the business.",
    when: "After starting operations, depending on state and activity.",
    applicants: "Business entity, state-dependent",
    sourceLabel: "Relevant state authority",
    appliesTo: ["COMPANY", "LLP", "PARTNERSHIP", "PROPRIETORSHIP"],
  },
];

export function DocumentChecklist() {
  const [structure, setStructure] = useState<Structure>("COMPANY");
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const visible = useMemo(
    () =>
      documents.filter(
        (doc) => doc.appliesTo.includes(structure) || structure === "ALL",
      ),
    [structure],
  );

  const doneCount = visible.filter((doc) => checked[doc.id]).length;

  return (
    <div className="card-surface p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full sm:max-w-xs">
          <label htmlFor="structure-filter" className={labelClass}>
            Filter by business structure
          </label>
          <select
            id="structure-filter"
            className="input-base"
            value={structure}
            onChange={(event) => setStructure(event.target.value as Structure)}
          >
            {structures.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-3">
          <p className="text-xs font-semibold text-muted" aria-live="polite">
            {doneCount} of {visible.length} checked
          </p>
          <button
            type="button"
            onClick={() => setChecked({})}
            className="inline-flex items-center gap-1.5 rounded-lg border border-navy-200 px-3 py-2 text-xs font-semibold text-navy-800 hover:bg-navy-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      <p className="mt-3 rounded-md bg-surface p-3 text-xs leading-relaxed text-muted">
        This checklist is a preparation aid only. The applicable list depends on your entity,
        state, activity and the current official process. Checkboxes are not saved and are
        never sent to the Incubation Cell.
      </p>

      <ul className="mt-5 space-y-3">
        {visible.map((doc) => {
          const isChecked = Boolean(checked[doc.id]);
          return (
            <li
              key={doc.id}
              className={cn(
                "rounded-lg border p-4 transition-colors",
                isChecked ? "border-teal-300 bg-teal-50/50" : "border-line bg-white",
              )}
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isChecked}
                  aria-label={`Mark ${doc.name} as prepared`}
                  onClick={() =>
                    setChecked((current) => ({ ...current, [doc.id]: !current[doc.id] }))
                  }
                  className="mt-0.5 shrink-0 rounded text-teal-700"
                >
                  {isChecked ? (
                    <CheckSquare className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Square className="h-5 w-5 text-navy-400" aria-hidden="true" />
                  )}
                </button>
                <div className="min-w-0">
                  <p className="font-semibold text-navy-900">{doc.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{doc.purpose}</p>
                  <dl className="mt-2 grid gap-2 text-xs text-muted sm:grid-cols-2">
                    <div>
                      <dt className="font-semibold text-navy-700">When it may be required</dt>
                      <dd className="mt-0.5">{doc.when}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-navy-700">Applicable applicant</dt>
                      <dd className="mt-0.5">{doc.applicants}</dd>
                    </div>
                  </dl>
                  <p className="mt-2 text-xs text-muted">
                    <span className="font-semibold text-navy-700">Source:</span>{" "}
                    {doc.sourceUrl ? (
                      <a
                        href={doc.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-teal-800 underline"
                      >
                        {doc.sourceLabel}
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : (
                      doc.sourceLabel
                    )}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
