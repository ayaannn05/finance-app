import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  APP_URL: z.string().url(),
  AUTH_SECRET: z.string().min(32),
  JWT_ACCESS_SECRET: z.string().min(32),
  JWT_REFRESH_SECRET: z.string().min(32),
  JWT_ACCESS_TTL_MINUTES: z.coerce.number().int().positive().max(60).default(15),
  JWT_REFRESH_TTL_DAYS: z.coerce.number().int().positive().max(90).default(30),
  MONGODB_URI: z.string().min(1),
  MONGODB_DB_NAME: z.string().min(1),
  ENCRYPTION_KEY: z.string().min(32),
  CSRF_SECRET: z.string().min(16),
  COOKIE_DOMAIN: z.string().min(1),
  EMAIL_PROVIDER: z.string().min(1),
  EMAIL_API_KEY: z.string().min(1),
  EMAIL_FROM: z.string().email(),
  AI_PROVIDER: z.enum(["openai", "gemini"]),
  OPENAI_API_KEY: z.string().optional(),
  GEMINI_API_KEY: z.string().optional(),
  AI_MODEL: z.string().min(1),
  REDIS_URL: z.string().url(),
  RATE_LIMIT_AUTH_POINTS: z.coerce.number().int().positive().default(5),
  RATE_LIMIT_AUTH_DURATION_SECONDS: z.coerce.number().int().positive().default(900),
  RATE_LIMIT_API_POINTS: z.coerce.number().int().positive().default(120),
  RATE_LIMIT_API_DURATION_SECONDS: z.coerce.number().int().positive().default(60),
  RATE_LIMIT_AI_POINTS: z.coerce.number().int().positive().default(20),
  RATE_LIMIT_AI_DURATION_SECONDS: z.coerce.number().int().positive().default(60),
  LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"]).default("info"),
  SENTRY_DSN: z.string().optional(),
  MARKET_DATA_API_KEY: z.string().min(1),
  PDF_SERVICE_CONFIG: z.string().optional(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  const formatted = parsed.error.issues
    .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
    .join("\n");

  throw new Error(`Invalid environment configuration:\n${formatted}`);
}

export const env = parsed.data;

export const isProduction = env.NODE_ENV === "production";
export const isDevelopment = env.NODE_ENV === "development";
export const isTest = env.NODE_ENV === "test";
