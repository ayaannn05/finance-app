import { z } from "zod";

import { created, fail } from "@/server/api/response";
import { validate } from "@/server/api/validate";
import { hashPassword } from "@/server/security/auth/password";

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(12).max(128),
});

export async function POST(request: Request) {
  try {
    const payload = validate(registerSchema, await request.json());
    await hashPassword(payload.password);

    return created({
      email: payload.email,
      message: "Registration scaffold endpoint is active.",
    });
  } catch {
    return fail("INVALID_REQUEST", "Invalid registration payload", 422);
  }
}
