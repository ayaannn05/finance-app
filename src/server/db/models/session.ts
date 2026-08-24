import { model, models, Schema, type InferSchemaType } from "mongoose";

import { userRef } from "@/server/db/models/shared";

const sessionSchema = new Schema(
  {
    ...userRef,
    refreshTokenHash: { type: String, required: true, unique: true, index: true },
    deviceId: { type: String, index: true },
    ipAddress: { type: String },
    userAgent: { type: String },
    locationHint: { type: String },
    expiresAt: { type: Date, required: true, index: true },
    revokedAt: { type: Date, default: null },
    rotatedFrom: { type: Schema.Types.ObjectId, ref: "Session", default: null },
    tokenFamilyId: { type: String, required: true, index: true },
    lastActiveAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

sessionSchema.index({ userId: 1, lastActiveAt: -1 });
sessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export type SessionDocument = InferSchemaType<typeof sessionSchema>;

export const SessionModel = models.Session || model("Session", sessionSchema);
