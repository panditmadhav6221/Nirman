export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-60";

export const btnTeal =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60";

export const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-navy-200 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-300 hover:bg-navy-50 disabled:cursor-not-allowed disabled:opacity-60";

export const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-navy-800 transition-colors hover:bg-navy-50";

export const labelClass = "mb-1.5 block text-sm font-semibold text-navy-900";
export const helpClass = "mt-1 text-xs text-muted";
export const errorClass = "mt-1 text-xs font-medium text-red-700";

export const fundingCategoryLabels: Record<string, string> = {
  GOVERNMENT_GRANT: "Government grant",
  SEED_FUNDING: "Seed funding",
  INVESTOR: "Investor / equity",
  SECTOR_SUPPORT: "Sector support",
  PREPARATION: "Preparation",
};
