import { RateLimiterMemory } from "rate-limiter-flexible";

import { env } from "@/config/env";

export const authRateLimiter = new RateLimiterMemory({
  points: env.RATE_LIMIT_AUTH_POINTS,
  duration: env.RATE_LIMIT_AUTH_DURATION_SECONDS,
});

export const apiRateLimiter = new RateLimiterMemory({
  points: env.RATE_LIMIT_API_POINTS,
  duration: env.RATE_LIMIT_API_DURATION_SECONDS,
});

export const aiRateLimiter = new RateLimiterMemory({
  points: env.RATE_LIMIT_AI_POINTS,
  duration: env.RATE_LIMIT_AI_DURATION_SECONDS,
});
