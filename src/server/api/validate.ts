import { z, ZodSchema } from "zod";

import { ValidationError } from "@/server/api/errors";
import { assertNoDangerousKeys } from "@/server/api/validators/no-sql";

export const validate = <T>(schema: ZodSchema<T>, payload: unknown): T => {
  try {
    assertNoDangerousKeys(payload);
  } catch {
    throw new ValidationError("Unsafe payload rejected");
  }

  const parsed = schema.safeParse(payload);

  if (!parsed.success) {
    throw new ValidationError("Validation failed", { issues: z.flattenError(parsed.error) });
  }

  return parsed.data;
};
