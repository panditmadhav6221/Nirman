import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { createSession, verifyPassword } from "@/lib/auth";
import { isSameOrigin, jsonError, jsonOk } from "@/lib/api";
import { fieldErrors, formObject, loginSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/api";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return jsonError("This request was blocked for security reasons.", 403);
  }

  const ip = clientIp(request);
  const limit = rateLimit(`admin-login:${ip}`, 10, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: { message: "Too many login attempts. Try again later." } },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return jsonError("The form could not be read.", 400);
  }

  const parsed = loginSchema.safeParse(formObject(formData));
  if (!parsed.success) {
    return jsonError("Check your email and password.", 422, fieldErrors(parsed.error));
  }

  const user = await prisma.adminUser.findUnique({ where: { email: parsed.data.email } });
  if (!user || !user.isActive) {
    return jsonError("Invalid credentials.", 401);
  }

  const valid = await verifyPassword(parsed.data.password, user.passwordHash);
  if (!valid) {
    return jsonError("Invalid credentials.", 401);
  }

  await createSession(user.id);
  return jsonOk({ message: "Signed in." });
}
