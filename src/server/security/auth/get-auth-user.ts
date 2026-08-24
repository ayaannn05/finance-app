import type { NextRequest } from "next/server";

import { UnauthorizedError } from "@/server/api/errors";
import { verifyAccessToken } from "@/server/security/auth/tokens";
import type { AuthenticatedUser } from "@/types/auth";

const extractBearer = (header: string | null) => {
  if (!header) return null;
  if (!header.startsWith("Bearer ")) return null;
  return header.slice(7).trim();
};

export const getAuthenticatedUser = async (request: NextRequest): Promise<AuthenticatedUser> => {
  const accessTokenFromCookie = request.cookies.get("access_token")?.value;
  const accessTokenFromHeader = extractBearer(request.headers.get("authorization"));
  const token = accessTokenFromCookie ?? accessTokenFromHeader;

  if (!token) {
    throw new UnauthorizedError("Missing access token");
  }

  const payload = await verifyAccessToken(token).catch(() => {
    throw new UnauthorizedError("Invalid access token");
  });

  if (!payload.sub || !payload.sid || !payload.email) {
    throw new UnauthorizedError("Invalid access token payload");
  }

  return {
    userId: payload.sub,
    email: payload.email,
    sessionId: payload.sid,
    twoFactorVerified: Boolean(payload.mfa),
  };
};
