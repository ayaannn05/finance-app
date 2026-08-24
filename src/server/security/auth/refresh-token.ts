import crypto from "node:crypto";

export const generateRefreshToken = () => crypto.randomBytes(48).toString("base64url");

export const hashRefreshToken = (token: string) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};
