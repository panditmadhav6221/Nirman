export const SITE = {
  name: "Incubation Cell",
  tagline: "Innovation, entrepreneurship and startup support",
  shortName: "IC",
} as const;

export const MAIN_NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/idea", label: "Idea" },
  { href: "/registration", label: "Registration" },
  { href: "/funding", label: "Funding" },
  { href: "/contact", label: "Contact" },
] as const;

export const IDEA_NAV = [
  {
    href: "/idea/validation",
    label: "Idea Validation",
    description:
      "A structured path from a raw problem to a tested, evidence-backed idea.",
  },
  {
    href: "/idea/resources",
    label: "Templates & Resources",
    description:
      "Practical worksheets and templates for planning, discovery and pitching.",
  },
  {
    href: "/idea/opportunities",
    label: "Competitions & Mentorship",
    description:
      "Listings for competitions, mentorship and campus innovation programmes.",
  },
  {
    href: "/idea/submit",
    label: "Submit an Idea",
    description:
      "Share your idea with the Incubation Cell through the secure submission form.",
  },
] as const;

export const REGISTRATION_NAV = [
  {
    href: "/registration/structures",
    label: "Business Structures",
    description:
      "Compare proprietorship, partnership, LLP and private limited company.",
  },
  {
    href: "/registration/incorporation",
    label: "Incorporation Guide",
    description: "A step-by-step orientation to company incorporation in India.",
  },
  {
    href: "/registration/dpiit-recognition",
    label: "DPIIT Recognition",
    description:
      "Understand what Startup India recognition is, and what it is not.",
  },
  {
    href: "/registration/documents",
    label: "Document Checklist",
    description:
      "Check documents that may apply to your structure and application.",
  },
] as const;

export const PUBLICATION_STATUSES = ["DRAFT", "PUBLISHED", "ARCHIVED"] as const;
export type PublicationStatus = (typeof PUBLICATION_STATUSES)[number];

export const PUBLICATION_STATUS_LABELS: Record<string, string> = {
  DRAFT: "Draft",
  PUBLISHED: "Published",
  ARCHIVED: "Archived",
};

export const APPLICATION_STATUSES = [
  "NEEDS_VERIFICATION",
  "UPCOMING",
  "OPEN",
  "CLOSED",
  "PAUSED",
  "ARCHIVED",
] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const APPLICATION_STATUS_LABELS: Record<string, string> = {
  NEEDS_VERIFICATION: "Needs verification",
  UPCOMING: "Upcoming",
  OPEN: "Open",
  CLOSED: "Closed",
  PAUSED: "Paused",
  ARCHIVED: "Archived",
};

export const VERIFICATION_STATUSES = [
  "NEEDS_VERIFICATION",
  "VERIFIED",
] as const;
export type VerificationStatus = (typeof VERIFICATION_STATUSES)[number];

export const VERIFICATION_STATUS_LABELS: Record<string, string> = {
  NEEDS_VERIFICATION: "Needs verification",
  VERIFIED: "Verified",
};

export const FUNDING_CATEGORIES = [
  { value: "GOVERNMENT_GRANT", label: "Government grants & schemes" },
  { value: "SEED_FUNDING", label: "Seed funding & incubation support" },
  { value: "INVESTOR", label: "Investor & equity-related" },
  { value: "SECTOR_SUPPORT", label: "Sector-specific support" },
  { value: "PREPARATION", label: "Funding preparation resources" },
] as const;

export const STARTUP_STAGES = [
  { value: "IDEA", label: "Idea stage" },
  { value: "VALIDATION", label: "Validation / early discovery" },
  { value: "EARLY", label: "Early-stage startup" },
  { value: "GROWTH", label: "Growth stage" },
  { value: "ANY", label: "Any stage" },
] as const;

export const SECTORS = [
  { value: "GENERAL", label: "General / cross-sector" },
  { value: "TECHNOLOGY", label: "Technology & software" },
  { value: "AGRICULTURE", label: "Agriculture" },
  { value: "HEALTHCARE", label: "Healthcare" },
  { value: "CLEANTECH", label: "Clean energy & environment" },
  { value: "EDUCATION", label: "Education" },
  { value: "SOCIAL", label: "Social impact" },
] as const;

export const RESOURCE_CATEGORIES = [
  { value: "TEMPLATE", label: "Template" },
  { value: "GUIDE", label: "Guide" },
  { value: "CHECKLIST", label: "Checklist" },
  { value: "WORKSHEET", label: "Worksheet" },
] as const;

export const SUBMISSION_STATUSES = [
  "NEW",
  "UNDER_REVIEW",
  "SHORTLISTED",
  "CLOSED",
] as const;

export const SUBMISSION_STATUS_LABELS: Record<string, string> = {
  NEW: "New",
  UNDER_REVIEW: "Under review",
  SHORTLISTED: "Shortlisted",
  CLOSED: "Closed",
};

export const ROLES = ["ADMIN", "EDITOR"] as const;
export type Role = (typeof ROLES)[number];

export const CONTENT_SECTIONS = [
  { value: "IDEA", label: "Idea Hub" },
  { value: "REGISTRATION", label: "Registration Hub" },
  { value: "FUNDING", label: "Funding Hub" },
  { value: "ABOUT", label: "About" },
  { value: "LEGAL", label: "Legal" },
  { value: "CONTACT", label: "Contact" },
  { value: "CUSTOM", label: "Custom page" },
] as const;

export const ACCENT = {
  idea: "amber",
  registration: "blue",
  funding: "teal",
} as const;

export function labelFor(
  list: readonly { value: string; label: string }[],
  value: string | null | undefined,
): string {
  if (!value) return "—";
  return list.find((item) => item.value === value)?.label ?? value;
}

export const DEMO_NOTICE =
  "Demonstration record created for interface testing only. It is not a live scheme and must not be treated as funding advice.";

export const PLACEHOLDER_NOTICE =
  "Placeholder content pending verification and institutional approval.";
