import type { ResponseCookie } from "next/dist/compiled/@edge-runtime/cookies";

import { env, isProduction } from "@/config/env";

const baseCookie: Partial<ResponseCookie> = {
  httpOnly: true,
  secure: isProduction,
  sameSite: "lax",
  path: "/",
  domain: env.COOKIE_DOMAIN,
};

export const buildAccessTokenCookie = (token: string, maxAgeSeconds: number): ResponseCookie => ({
  ...baseCookie,
  name: "access_token",
  value: token,
  maxAge: maxAgeSeconds,
});

export const buildRefreshTokenCookie = (token: string, maxAgeSeconds: number): ResponseCookie => ({
  ...baseCookie,
  sameSite: "strict",
  name: "refresh_token",
  value: token,
  maxAge: maxAgeSeconds,
});

export const clearAccessTokenCookie = (): ResponseCookie => ({
  ...baseCookie,
  name: "access_token",
  value: "",
  maxAge: 0,
});

export const clearRefreshTokenCookie = (): ResponseCookie => ({
  ...baseCookie,
  name: "refresh_token",
  value: "",
  maxAge: 0,
  sameSite: "strict",
});
