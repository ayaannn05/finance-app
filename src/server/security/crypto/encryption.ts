import crypto from "node:crypto";

import { env } from "@/config/env";

const algorithm = "aes-256-gcm";
const key = Buffer.from(env.ENCRYPTION_KEY).subarray(0, 32);

export const encrypt = (value: string) => {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  const encrypted = Buffer.concat([cipher.update(value, "utf8"), cipher.final()]);
  const authTag = cipher.getAuthTag();

  return Buffer.concat([iv, authTag, encrypted]).toString("base64");
};

export const decrypt = (payload: string) => {
  const input = Buffer.from(payload, "base64");
  const iv = input.subarray(0, 12);
  const authTag = input.subarray(12, 28);
  const encrypted = input.subarray(28);

  const decipher = crypto.createDecipheriv(algorithm, key, iv);
  decipher.setAuthTag(authTag);

  return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8");
};
