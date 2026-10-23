"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  FileUp,
  Loader2,
  ShieldCheck,
  UploadCloud,
} from "lucide-react";
import { ideaSubmissionSchema } from "@/lib/validation";
import { errorClass, helpClass, labelClass } from "@/lib/ui";

type Result = {
  referenceId: string;
  message: string;
};

const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [".pdf", ".pptx", ".docx"];

const fields = [
  {
    name: "name",
    label: "Full name",
    placeholder: "e.g. Aisha Verma",
    autoComplete: "name",
    required: true,
  },
  {
    name: "email",
    label: "Email address",
    placeholder: "you@college.edu",
    type: "email",
    autoComplete: "email",
    required: true,
    help: "Use an address you check regularly. A college email is preferred.",
  },
  {
    name: "department",
    label: "Department",
    placeholder: "e.g. Computer Science",
    required: true,
  },
] as const;

export function SubmissionForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [fileError, setFileError] = useState("");

  function validateFile(file: File | null): boolean {
    setFileError("");
    if (!file || file.size === 0) return true;
    const extension = `.${file.name.split(".").pop()?.toLowerCase() ?? ""}`;
    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      setFileError("Upload a PDF, PPTX or DOCX file.");
      return false;
    }
    if (file.size > MAX_BYTES) {
      setFileError("The pitch deck must be 10 MB or smaller.");
      return false;
    }
    return true;
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const fileInput = form.elements.namedItem("pitchDeck") as HTMLInputElement | null;
    const file = fileInput?.files?.[0] ?? null;

    if (!validateFile(file)) return;

    const candidate: Record<string, string> = {};
    for (const [key, value] of data.entries()) {
      if (typeof value === "string" && key !== "pitchDeck") candidate[key] = value;
    }

    const parsed = ideaSubmissionSchema.safeParse(candidate);
    if (parsed.success === false) {
      const errors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path.map(String).join(".") || "form";
        if (!errors[key]) errors[key] = issue.message;
      }
      setFieldErrors(errors);
      setError("Please correct the highlighted fields.");
      document.getElementById("submission-error-summary")?.focus();
      return;
    }

    setPending(true);
    setError("");
    setFieldErrors({});
    setResult(null);

    try {
      const response = await fetch("/api/idea-submissions", {
        method: "POST",
        body: data,
      });
      const payload = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            data?: Result;
            error?: { message?: string; fields?: Record<string, string> };
          }
        | null;

      if (!response.ok || !payload?.ok || !payload.data?.referenceId) {
        setError(
          payload?.error?.message ??
            "The submission could not be saved. Please try again later.",
        );
        if (payload?.error?.fields) setFieldErrors(payload.error.fields);
        return;
      }

      setResult(payload.data);
      form.reset();
    } catch {
      setError(
        "The submission could not reach the server. Check your connection and try again.",
      );
    } finally {
      setPending(false);
    }
  }

  if (result) {
    return (
      <div className="card-surface p-6 sm:p-8" role="status">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-bold text-navy-900">
          Idea submitted
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Your submission was saved. Keep the reference ID below for any follow-up. Saving a
          submission does not guarantee review, incubation support or funding.
        </p>
        <div className="mt-5 rounded-lg border border-line bg-surface p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-muted">
            Reference ID
          </p>
          <p className="mt-1 font-mono text-xl font-bold tracking-wide text-navy-900">
            {result.referenceId}
          </p>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          Authorised Incubation Cell staff can review this submission. Uploaded files are not
          publicly accessible. See the{" "}
          <Link href="/privacy" className="font-semibold text-teal-800 underline">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setError("");
            }}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
          >
            Submit another idea
          </button>
          <Link
            href="/idea/resources"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy-200 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-navy-50"
          >
            Browse templates
          </Link>
        </div>
        <p className="sr-only">{result.message}</p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6">
      {error && (
        <div
          id="submission-error-summary"
          tabIndex={-1}
          role="alert"
          className="flex gap-3 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>{error}</p>
        </div>
      )}

      <fieldset className="card-surface p-5 sm:p-6">
        <legend className="px-1 font-display text-lg font-bold text-navy-900">
          Your details
        </legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {fields.map((field) => (
            <div key={field.name}>
              <label htmlFor={field.name} className={labelClass}>
                {field.label} <span className="text-red-700">*</span>
              </label>
              <input
                id={field.name}
                name={field.name}
                type={"type" in field ? (field.type as string) : "text"}
                autoComplete={"autoComplete" in field ? field.autoComplete : undefined}
                required
                aria-required="true"
                aria-invalid={Boolean(fieldErrors[field.name]) || undefined}
                aria-describedby={
                  fieldErrors[field.name]
                    ? `${field.name}-error`
                    : "help" in field
                      ? `${field.name}-help`
                      : undefined
                }
                className="input-base"
                placeholder={field.placeholder}
              />
              {"help" in field && field.help && (
                <p id={`${field.name}-help`} className={helpClass}>
                  {field.help}
                </p>
              )}
              {fieldErrors[field.name] && (
                <p id={`${field.name}-error`} className={errorClass}>
                  {fieldErrors[field.name]}
                </p>
              )}
            </div>
          ))}
          <div>
            <label htmlFor="academicYear" className={labelClass}>
              Academic year <span className="text-red-700">*</span>
            </label>
            <select
              id="academicYear"
              name="academicYear"
              required
              defaultValue=""
              aria-required="true"
              aria-invalid={Boolean(fieldErrors.academicYear) || undefined}
              aria-describedby={
                fieldErrors.academicYear ? "academicYear-error" : undefined
              }
              className="input-base"
            >
              <option value="" disabled>
                Select year
              </option>
              <option value="First year">First year</option>
              <option value="Second year">Second year</option>
              <option value="Third year">Third year</option>
              <option value="Fourth year">Fourth year</option>
              <option value="Postgraduate">Postgraduate</option>
              <option value="Research scholar">Research scholar</option>
              <option value="Recent graduate">Recent graduate</option>
              <option value="Other">Other</option>
            </select>
            {fieldErrors.academicYear && (
              <p id="academicYear-error" className={errorClass}>
                {fieldErrors.academicYear}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      <fieldset className="card-surface p-5 sm:p-6">
        <legend className="px-1 font-display text-lg font-bold text-navy-900">
          The idea
        </legend>
        <div className="mt-4 space-y-4">
          <div>
            <label htmlFor="ideaTitle" className={labelClass}>
              Idea title <span className="text-red-700">*</span>
            </label>
            <input
              id="ideaTitle"
              name="ideaTitle"
              required
              maxLength={160}
              aria-required="true"
              aria-invalid={Boolean(fieldErrors.ideaTitle) || undefined}
              aria-describedby={fieldErrors.ideaTitle ? "ideaTitle-error" : undefined}
              className="input-base"
              placeholder="A short, specific working title"
            />
            {fieldErrors.ideaTitle && (
              <p id="ideaTitle-error" className={errorClass}>
                {fieldErrors.ideaTitle}
              </p>
            )}
          </div>

          {[
            {
              name: "problemStatement",
              label: "Problem statement",
              help: "Who experiences the problem, when, and what does it cost them? Do not lead with your solution.",
              placeholder: "Describe the real problem you have observed…",
            },
            {
              name: "proposedSolution",
              label: "Proposed solution",
              help: "Describe the smallest version you could test. Be clear about what is still unproven.",
              placeholder: "How might you solve it? What is your first test?",
            },
            {
              name: "targetUsers",
              label: "Target users",
              help: "Be specific. Who is your first user segment, and how will you reach them?",
              placeholder: "e.g. Second-year hostel students with evening labs…",
            },
          ].map((field) => (
            <div key={field.name}>
              <label htmlFor={field.name} className={labelClass}>
                {field.label} <span className="text-red-700">*</span>
              </label>
              <textarea
                id={field.name}
                name={field.name}
                required
                rows={4}
                aria-required="true"
                aria-invalid={Boolean(fieldErrors[field.name]) || undefined}
                aria-describedby={`${field.name}-help${
                  fieldErrors[field.name] ? ` ${field.name}-error` : ""
                }`}
                className="input-base min-h-28"
                placeholder={field.placeholder}
              />
              <p id={`${field.name}-help`} className={helpClass}>
                {field.help}
              </p>
              {fieldErrors[field.name] && (
                <p id={`${field.name}-error`} className={errorClass}>
                  {fieldErrors[field.name]}
                </p>
              )}
            </div>
          ))}
        </div>
      </fieldset>

      <fieldset className="card-surface p-5 sm:p-6">
        <legend className="px-1 font-display text-lg font-bold text-navy-900">
          Optional pitch deck
        </legend>
        <div className="mt-4">
          <label htmlFor="pitchDeck" className={labelClass}>
            Pitch deck file
          </label>
          <div className="rounded-lg border border-dashed border-navy-200 bg-surface p-4">
            <div className="flex items-start gap-3">
              <UploadCloud className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
              <div className="w-full">
                <input
                  id="pitchDeck"
                  name="pitchDeck"
                  type="file"
                  accept=".pdf,.pptx,.docx,application/pdf,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="block w-full text-sm text-navy-800 file:mr-3 file:rounded-md file:border-0 file:bg-navy-900 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-navy-800"
                  aria-describedby={`pitchDeck-help${fileError ? " pitchDeck-error" : ""}`}
                  aria-invalid={Boolean(fileError) || undefined}
                  onChange={(event) => validateFile(event.target.files?.[0] ?? null)}
                />
                <p id="pitchDeck-help" className={helpClass}>
                  PDF, PPTX or DOCX. Maximum 10 MB. Stored privately; not publicly
                  downloadable. Optional.
                </p>
                {fileError && (
                  <p id="pitchDeck-error" className={errorClass}>
                    {fileError}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </fieldset>

      <div className="rounded-lg border border-line bg-white p-5">
        <label htmlFor="consent" className="flex cursor-pointer items-start gap-3 text-sm">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            aria-required="true"
            aria-invalid={Boolean(fieldErrors.consent) || undefined}
            aria-describedby="consent-help"
            className="mt-0.5 h-4 w-4 rounded border-navy-300 text-teal-700 focus:ring-teal-600"
          />
          <span>
            <span className="font-semibold text-navy-900">
              I agree to the privacy notice. <span className="text-red-700">*</span>
            </span>
            <span id="consent-help" className="mt-1 block text-xs leading-relaxed text-muted">
              I understand that submitting an idea does not create a confidential
              relationship, guarantee review or protect intellectual property. See the{" "}
              <Link href="/privacy" className="font-semibold text-teal-800 underline">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link href="/terms" className="font-semibold text-teal-800 underline">
                Terms
              </Link>
              .
            </span>
            {fieldErrors.consent && (
              <span className={errorClass}>{fieldErrors.consent}</span>
            )}
          </span>
        </label>

        <div className="mt-3 flex gap-2.5 rounded-lg bg-surface p-3 text-xs text-muted">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" aria-hidden="true" />
          <p>
            Files are validated on the server, renamed and stored outside the public web
            directory. Submission data is visible only to authorised administrators.
          </p>
        </div>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-6 py-3 text-sm font-bold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Submitting…
              </>
            ) : (
              <>
                <FileUp className="h-4 w-4" aria-hidden="true" />
                Submit idea securely
              </>
            )}
          </button>
          <p className="text-xs text-muted" aria-live="polite">
            {pending
              ? "Saving your submission — do not close this page."
              : "A reference ID is shown only after the server saves the submission."}
          </p>
        </div>

        <div aria-hidden="true" className="absolute -left-[9999px]">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>
    </form>
  );
}
