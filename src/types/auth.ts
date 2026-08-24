export type AuthenticatedUser = {
  userId: string;
  email: string;
  sessionId: string;
  twoFactorVerified: boolean;
};

export type AccessTokenPayload = {
  sub: string;
  sid: string;
  email: string;
  mfa: boolean;
};
