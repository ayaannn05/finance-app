import crypto from "node:crypto";

export const buildIdempotencyKey = (...parts: Array<string | number | Date>) => {
  const payload = parts
    .map((part) => (part instanceof Date ? part.toISOString() : String(part)))
    .join(":");

  return crypto.createHash("sha256").update(payload).digest("hex");
};
