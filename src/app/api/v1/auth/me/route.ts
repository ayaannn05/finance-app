import type { NextRequest } from "next/server";

import { ok } from "@/server/api/response";
import { withAuth } from "@/server/api/with-auth";

export const GET = withAuth(async (_request: NextRequest, { user }) => {
  return ok({ user });
});
