import { checkSystemHealth } from "@/server/services/health.service";
import { fail, ok } from "@/server/api/response";

export async function GET() {
  try {
    const health = await checkSystemHealth();
    return ok(health);
  } catch {
    return fail("SERVICE_UNAVAILABLE", "Service temporarily unavailable", 503);
  }
}
