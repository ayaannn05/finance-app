import type { NextRequest } from "next/server";

import { handleRouteError } from "@/server/api/error-handlers/handle-route-error";
import { requireAuth } from "@/server/security/auth/require-auth";

type AuthenticatedRouteHandler = Parameters<typeof requireAuth<Response>>[1];

export const withAuth =
  (handler: AuthenticatedRouteHandler): ((request: NextRequest) => Promise<Response>) =>
  async (request) => {
    try {
      return await requireAuth(request, handler);
    } catch (error) {
      return handleRouteError(error);
    }
  };
