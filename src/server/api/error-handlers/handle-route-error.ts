import { AppError } from "@/server/api/errors";
import { fail } from "@/server/api/response";

export const handleRouteError = (error: unknown) => {
  if (error instanceof AppError) {
    return fail(error.code, error.message, error.status, error.details);
  }

  return fail("INTERNAL_SERVER_ERROR", "Unexpected error occurred", 500);
};
