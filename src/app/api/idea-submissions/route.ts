import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { clientIp, isSameOrigin, jsonError, jsonOk } from "@/lib/api";
import {
  FileValidationError,
  MAX_PITCH_DECK_BYTES,
  removeStoredFile,
  saveUploadedFile,
} from "@/lib/files";
import { rateLimit } from "@/lib/rate-limit";
import { referenceId } from "@/lib/format";
import { fieldErrors, formObject, ideaSubmissionSchema } from "@/lib/validation";

export const runtime = "nodejs";

const MAX_REQUEST_BYTES = MAX_PITCH_DECK_BYTES + 1024 * 1024;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return jsonError("This request was blocked for security reasons.", 403);
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
    return jsonError("The uploaded form is too large. The pitch deck limit is 10 MB.", 413);
  }

  const ip = clientIp(request);
  const limit = rateLimit(`idea-submission:${ip}`, 5, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: {
          message:
            "Too many submission attempts. Please wait and try again later, or contact the Incubation Cell directly.",
        },
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return jsonError("The form could not be read. Refresh the page and try again.", 400);
  }

  if (typeof formData.get("website") === "string" && formData.get("website") !== "") {
    return jsonError("The submission could not be accepted.", 400);
  }

  const parsed = ideaSubmissionSchema.safeParse(formObject(formData));
  if (!parsed.success) {
    return jsonError(
      "Please correct the highlighted fields.",
      422,
      fieldErrors(parsed.error),
    );
  }

  const data = parsed.data;

  const existing = await prisma.submission.findFirst({
    where: {
      email: data.email,
      ideaTitle: data.ideaTitle,
      createdAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
    },
    select: { referenceId: true },
    orderBy: { createdAt: "desc" },
  });
  if (existing) {
    return jsonError(
      `An earlier submission with this title from the same email already exists (reference ${existing.referenceId}). Contact the cell if you need to update it.`,
      409,
    );
  }

  let storedFile: Awaited<ReturnType<typeof saveUploadedFile>> | null = null;
  const pitchDeck = formData.get("pitchDeck");

  try {
    if (pitchDeck instanceof File && pitchDeck.size > 0) {
      storedFile = await saveUploadedFile(pitchDeck, "pitch");
    }

    const submission = await prisma.submission.create({
      data: {
        referenceId: referenceId(),
        name: data.name,
        email: data.email,
        department: data.department,
        academicYear: data.academicYear,
        ideaTitle: data.ideaTitle,
        problemStatement: data.problemStatement,
        proposedSolution: data.proposedSolution,
        targetUsers: data.targetUsers,
        filePath: storedFile?.relativePath ?? null,
        originalFileName: storedFile ? pitchDeck instanceof File ? sanitizeName(pitchDeck.name) : null : null,
        fileMime: storedFile && pitchDeck instanceof File ? pitchDeck.type || null : null,
        fileSize: storedFile?.size ?? null,
        status: "NEW",
      },
      select: { referenceId: true },
    });

    return jsonOk(
      {
        referenceId: submission.referenceId,
        message:
          "Your submission was saved successfully. Keep the reference ID for follow-up.",
      },
      { status: 201 },
    );
  } catch (error) {
    if (storedFile) await removeStoredFile(storedFile.relativePath);

    if (error instanceof FileValidationError) {
      return jsonError(error.message, 422, { pitchDeck: error.message });
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      console.error("Idea submission database error", { code: error.code });
      return jsonError(
        "The submission could not be saved. Please try again in a moment.",
        500,
      );
    }

    console.error("Idea submission failed", error);
    return jsonError(
      "The submission could not be saved. Please try again in a moment.",
      500,
    );
  }
}

function sanitizeName(name: string): string {
  return name.replace(/[^\w.\- ()]/g, "_").slice(0, 200);
}
