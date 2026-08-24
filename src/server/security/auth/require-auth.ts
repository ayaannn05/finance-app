import type { NextRequest } from "next/server";

import { getAuthenticatedUser } from "@/server/security/auth/get-auth-user";

export const requireAuth = async <T>(
  request: NextRequest,
  handler: (request: NextRequest, context: { user: Awaited<ReturnType<typeof getAuthenticatedUser>> }) => Promise<T>,
) => {
  const user = await getAuthenticatedUser(request);
  return handler(request, { user });
};
