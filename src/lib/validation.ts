import { z } from "zod";
import {
  APPLICATION_STATUSES,
  CONTENT_SECTIONS,
  FUNDING_CATEGORIES,
  PUBLICATION_STATUSES,
  RESOURCE_CATEGORIES,
  ROLES,
  SECTORS,
  STARTUP_STAGES,
  SUBMISSION_STATUSES,
  VERIFICATION_STATUSES,
} from "@/lib/constants";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const slugSchema = z
  .string()
  .trim()
  .min(2, "Slug must be at least 2 characters.")
  .max(90, "Slug is too long.")
  .regex(slugPattern, "Use lowercase letters, numbers and single hyphens only.");

export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

const optionalUrl = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value ? value : undefined))
  .refine((value) => value === undefined || isHttpUrl(value), {
    message: "Enter a complete http(s) URL.",
  });

const optionalText = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value ? value : undefined));

const optionalDate = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value ? new Date(value) : undefined))
  .refine((value) => value === undefined || !Number.isNaN(value.getTime()), {
    message: "Enter a valid date.",
  });

const requiredDate = z
  .string()
  .trim()
  .min(1, "This date is required.")
  .transform((value, ctx) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      ctx.addIssue({ code: "custom", message: "Enter a valid date." });
      return z.NEVER;
    }
    return date;
  });

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, "Enter your email address.")
    .max(200)
    .email("Enter a valid email address."),
  password: z.string().min(1, "Enter your password.").max(200),
});

export const contentPageSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(3, "Title is required.").max(200),
  slug: slugSchema,
  section: z.enum(
    CONTENT_SECTIONS.map((item) => item.value) as [
      string,
      ...string[],
    ],
  ),
  summary: z
    .string()
    .trim()
    .min(10, "Write a short summary.")
    .max(500, "Summary must be 500 characters or fewer."),
  content: z.string().trim().min(20, "Add page content.").max(120_000),
  sourceUrl: optionalUrl,
  verificationNote: z.string().trim().max(500).optional(),
  lastVerifiedAt: optionalDate,
  status: z.enum(PUBLICATION_STATUSES),
});

export const resourceSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(3).max(200),
  slug: slugSchema,
  description: z.string().trim().min(20).max(1500),
  category: z.enum(
    RESOURCE_CATEGORIES.map((item) => item.value) as [string, ...string[]],
  ),
  stage: z.enum(STARTUP_STAGES.map((item) => item.value) as [string, ...string[]]),
  filePath: z
    .string()
    .trim()
    .max(500)
    .optional()
    .refine(
      (value) =>
        !value ||
        value.startsWith("/resources/") ||
        value.startsWith("/uploads/"),
      { message: "File path must stay inside an approved public folder." },
    ),
  sourceUrl: optionalUrl,
  owner: z.string().trim().max(200).optional(),
  lastUpdatedAt: optionalDate,
  status: z.enum(PUBLICATION_STATUSES),
});

export const opportunitySchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(5).max(220),
  slug: slugSchema,
  summary: z.string().trim().min(20).max(600),
  description: z.string().trim().min(40).max(20_000),
  organization: z.string().trim().min(2).max(240),
  category: z.enum(
    FUNDING_CATEGORIES.map((item) => item.value) as [string, ...string[]],
  ),
  stage: z.enum(STARTUP_STAGES.map((item) => item.value) as [string, ...string[]]),
  sector: z.enum(SECTORS.map((item) => item.value) as [string, ...string[]]),
  eligibility: z.string().trim().min(10).max(6000),
  supportDetails: z.string().trim().min(10).max(6000),
  amountNote: z.string().trim().max(500).optional(),
  requiredDocuments: z.string().trim().max(4000).optional(),
  applicationSteps: z.string().trim().min(10).max(6000),
  openingDate: optionalDate,
  deadline: optionalDate,
  applicationStatus: z.enum(APPLICATION_STATUSES),
  officialUrl: optionalUrl,
  sourceUrl: optionalUrl,
  verificationStatus: z.enum(VERIFICATION_STATUSES),
  lastVerifiedAt: optionalDate,
  reviewerNotes: z.string().trim().max(1000).optional(),
  isDemo: z.coerce.boolean().default(false),
  status: z.enum(PUBLICATION_STATUSES),
});

export const ideaOpportunitySchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(5).max(220),
  slug: slugSchema,
  organizer: z.string().trim().min(2).max(240),
  description: z.string().trim().min(40).max(20_000),
  eligibility: z.string().trim().min(10).max(6000),
  applicationProcess: z.string().trim().min(10).max(6000),
  startDate: optionalDate,
  endDate: optionalDate,
  applicationUrl: optionalUrl,
  sourceUrl: optionalUrl,
  applicationStatus: z.enum(APPLICATION_STATUSES),
  lastVerifiedAt: optionalDate,
  isDemo: z.coerce.boolean().default(false),
  status: z.enum(PUBLICATION_STATUSES),
});

export const leadershipSchema = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(3, "Name is required.").max(150),
  designation: z.string().trim().min(3, "Designation is required.").max(180),
  imageUrl: z
    .string()
    .trim()
    .optional()
    .refine(
      (value) =>
        !value ||
        value.startsWith("/uploads/") ||
        value.startsWith("/brand/") ||
        isHttpUrl(value),
      { message: "Use an uploaded image path or a complete URL." },
    ),
  biography: z.string().trim().min(20, "Add an approved biography.").max(3000),
  displayOrder: z.coerce.number().int().min(0).max(999),
  isPublished: z.coerce.boolean().default(false),
});

export const collegeProfileSchema = z.object({
  name: z.string().trim().min(2).max(200),
  shortName: z.string().trim().min(2).max(80),
  description: z.string().trim().min(20).max(4000),
  mission: z.string().trim().max(3000),
  vision: z.string().trim().max(3000),
  facilities: z.string().trim().max(3000),
  mentorship: z.string().trim().max(3000),
  activities: z.string().trim().max(3000),
  contactEmail: z.string().trim().max(200),
  contactPhone: z.string().trim().max(80),
  address: z.string().trim().max(600),
  officialUrl: z
    .string()
    .trim()
    .optional()
    .refine((value) => !value || isHttpUrl(value), {
      message: "Enter a complete URL.",
    }),
  collegeLogo: z.string().trim().min(1).max(500),
  cellLogo: z.string().trim().min(1).max(500),
  heroHeadline: z.string().trim().min(5).max(220),
  heroDescription: z.string().trim().min(20).max(1000),
  contentNote: z.string().trim().max(600),
});

export const ideaSubmissionSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(120),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(5, "Enter your email address.")
    .max(200)
    .email("Enter a valid email address."),
  department: z.string().trim().min(2, "Enter your department.").max(120),
  academicYear: z.string().trim().min(1, "Select your academic year.").max(40),
  ideaTitle: z.string().trim().min(5, "Give your idea a title.").max(160),
  problemStatement: z
    .string()
    .trim()
    .min(30, "Describe the problem in at least 30 characters.")
    .max(3000),
  proposedSolution: z
    .string()
    .trim()
    .min(30, "Describe your solution in at least 30 characters.")
    .max(5000),
  targetUsers: z
    .string()
    .trim()
    .min(10, "Describe your target users.")
    .max(1000),
  consent: z
    .string()
    .refine((value) => value === "on", "Confirm that you agree to the privacy notice."),
  website: z.string().max(0, "Spam detected.").optional().or(z.literal("")),
});

export const submissionReviewSchema = z.object({
  id: z.string().min(1),
  status: z.enum(SUBMISSION_STATUSES),
  adminNotes: z.string().trim().max(3000).optional(),
});

export const adminUserCreateSchema = z.object({
  name: z.string().trim().min(3).max(150),
  email: z.string().trim().toLowerCase().email().max(200),
  password: z
    .string()
    .min(12, "Use at least 12 characters.")
    .max(200)
    .regex(/[a-z]/, "Include a lowercase letter.")
    .regex(/[A-Z]/, "Include an uppercase letter.")
    .regex(/[0-9]/, "Include a number."),
  role: z.enum(ROLES),
});

export const passwordChangeSchema = z.object({
  currentPassword: z.string().min(1).max(200),
  newPassword: z
    .string()
    .min(12, "Use at least 12 characters.")
    .max(200)
    .regex(/[a-z]/, "Include a lowercase letter.")
    .regex(/[A-Z]/, "Include an uppercase letter.")
    .regex(/[0-9]/, "Include a number."),
});

export function formObject(formData: FormData): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") result[key] = value;
  }
  return result;
}

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const output: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.map(String).join(".") || "form";
    if (!output[key]) output[key] = issue.message;
  }
  return output;
}

export type ActionState = {
  ok: boolean;
  message: string;
  errors?: Record<string, string>;
};
