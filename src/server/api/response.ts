import { NextResponse } from "next/server";

import type { ApiErrorResponse, ApiSuccess } from "@/types/api";

export const ok = <T>(data: T, meta?: Record<string, unknown>) => {
  const body: ApiSuccess<T> = { success: true, data, meta };
  return NextResponse.json(body);
};

export const created = <T>(data: T, meta?: Record<string, unknown>) => {
  const body: ApiSuccess<T> = { success: true, data, meta };
  return NextResponse.json(body, { status: 201 });
};

export const fail = (
  code: string,
  message: string,
  status = 400,
  details?: Record<string, unknown>,
) => {
  const body: ApiErrorResponse = { success: false, error: { code, message, details } };
  return NextResponse.json(body, { status });
};

export const notImplemented = (feature: string) =>
  fail("NOT_IMPLEMENTED", `${feature} is not implemented yet`, 501);
