import Tokens from "csrf";

import { env } from "@/config/env";

const tokens = new Tokens();

export const createCsrfSecret = () => tokens.secretSync();

export const createCsrfToken = (secret: string) => tokens.create(secret + env.CSRF_SECRET);

export const verifyCsrfToken = (secret: string, token: string) =>
  tokens.verify(secret + env.CSRF_SECRET, token);
