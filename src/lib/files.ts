import "server-only";
import { randomBytes } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

export const MAX_PITCH_DECK_BYTES = 10 * 1024 * 1024;
export const MAX_MEDIA_BYTES = 8 * 1024 * 1024;

export class FileValidationError extends Error {}

const PITCH_EXTENSIONS = new Set([".pdf", ".pptx", ".docx"]);
const MEDIA_EXTENSIONS = new Set([".pdf", ".png", ".jpg", ".jpeg", ".webp"]);

function sniff(bytes: Uint8Array): "pdf" | "png" | "jpeg" | "webp" | "zip" | null {
  if (
    bytes.length >= 5 &&
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d
  ) {
    return "pdf";
  }
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "png";
  }
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "jpeg";
  }
  if (
    bytes.length >= 12 &&
    String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...bytes.slice(8, 12)) === "WEBP"
  ) {
    return "webp";
  }
  if (
    bytes.length >= 4 &&
    bytes[0] === 0x50 &&
    bytes[1] === 0x4b &&
    (bytes[2] === 0x03 || bytes[2] === 0x05) &&
    (bytes[3] === 0x04 || bytes[3] === 0x06)
  ) {
    return "zip";
  }
  return null;
}

function safeExtension(name: string): string {
  return path.extname(name).toLowerCase().replace(/[^a-z0-9.]/g, "");
}

function validateFile(
  file: File,
  kind: "pitch" | "media",
  bytes: Uint8Array,
): string {
  const ext = safeExtension(file.name);
  const max = kind === "pitch" ? MAX_PITCH_DECK_BYTES : MAX_MEDIA_BYTES;
  const allowed = kind === "pitch" ? PITCH_EXTENSIONS : MEDIA_EXTENSIONS;

  if (!allowed.has(ext)) {
    throw new FileValidationError(
      kind === "pitch"
        ? "Upload a PDF, PPTX or DOCX file."
        : "Upload a PDF, PNG, JPG or WEBP file.",
    );
  }
  if (file.size <= 0) throw new FileValidationError("The uploaded file is empty.");
  if (file.size > max) {
    throw new FileValidationError(
      `File is too large. The maximum size is ${Math.round(max / (1024 * 1024))} MB.`,
    );
  }

  const detected = sniff(bytes);
  const valid =
    (detected === "pdf" && ext === ".pdf") ||
    (kind === "media" &&
      ((detected === "png" && ext === ".png") ||
        (detected === "jpeg" && (ext === ".jpg" || ext === ".jpeg")) ||
        (detected === "webp" && ext === ".webp"))) ||
    (kind === "pitch" &&
      detected === "zip" &&
      (ext === ".pptx" || ext === ".docx"));

  if (!valid) {
    throw new FileValidationError(
      "The file contents do not match an allowed file type.",
    );
  }

  if (detected === "pdf") return ".pdf";
  if (detected === "png") return ".png";
  if (detected === "jpeg") return ".jpg";
  if (detected === "webp") return ".webp";
  return ext;
}

export async function saveUploadedFile(
  file: File,
  kind: "pitch" | "media",
): Promise<{ absolutePath: string; relativePath: string; storedName: string; size: number }> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const ext = validateFile(file, kind, bytes);
  const folder =
    kind === "pitch"
      ? path.join(process.cwd(), "private", "pitch-decks")
      : path.join(process.cwd(), "public", "uploads", "media");

  await mkdir(folder, { recursive: true });
  const storedName = `${Date.now()}-${randomBytes(12).toString("hex")}${ext}`;
  const absolutePath = path.join(folder, storedName);
  await writeFile(absolutePath, bytes, { flag: "wx" });

  return {
    absolutePath,
    relativePath:
      kind === "pitch"
        ? `private/pitch-decks/${storedName}`
        : `/uploads/media/${storedName}`,
    storedName,
    size: bytes.byteLength,
  };
}

export async function removeStoredFile(relativePath: string): Promise<void> {
  const normalized = relativePath.replace(/\\/g, "/");
  if (
    !normalized.startsWith("private/pitch-decks/") &&
    !normalized.startsWith("/uploads/media/")
  ) {
    return;
  }
  const absolute = normalized.startsWith("/")
    ? path.join(process.cwd(), "public", normalized)
    : path.join(process.cwd(), normalized);
  await unlink(absolute).catch(() => undefined);
}

export function resolvePrivatePath(relativePath: string): string | null {
  const normalized = relativePath.replace(/\\/g, "/");
  if (!normalized.startsWith("private/pitch-decks/")) return null;
  const base = path.join(process.cwd(), "private", "pitch-decks");
  const absolute = path.resolve(process.cwd(), normalized);
  if (!absolute.startsWith(path.resolve(base) + path.sep)) return null;
  if (!existsSync(absolute)) return null;
  return absolute;
}

export function publicFileExists(publicPath: string | null | undefined): boolean {
  if (!publicPath) return false;
  const normalized = publicPath.replace(/\\/g, "/");
  if (
    !normalized.startsWith("/resources/") &&
    !normalized.startsWith("/uploads/")
  ) {
    return false;
  }
  if (normalized.includes("..")) return false;
  return existsSync(path.join(process.cwd(), "public", normalized));
}
