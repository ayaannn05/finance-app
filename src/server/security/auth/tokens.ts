import { SignJWT, jwtVerify } from "jose";

import { env } from "@/config/env";
import type { AccessTokenPayload } from "@/types/auth";

const encoder = new TextEncoder();
const accessSecret = encoder.encode(env.JWT_ACCESS_SECRET);

export const signAccessToken = async (payload: AccessTokenPayload) => {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setSubject(payload.sub)
    .setExpirationTime(`${env.JWT_ACCESS_TTL_MINUTES}m`)
    .sign(accessSecret);
};

export const verifyAccessToken = async (token: string) => {
  const { payload } = await jwtVerify<AccessTokenPayload>(token, accessSecret, {
    algorithms: ["HS256"],
  });

  return payload;
};
