import { model, models, Schema, type InferSchemaType } from "mongoose";

import { userRef } from "@/server/db/models/shared";

const notificationPreferenceSchema = new Schema(
  {
    ...userRef,
    preferences: {
      budget: { email: { type: Boolean, default: true }, inApp: { type: Boolean, default: true } },
      creditCard: { email: { type: Boolean, default: true }, inApp: { type: Boolean, default: true } },
      goals: { email: { type: Boolean, default: true }, inApp: { type: Boolean, default: true } },
      security: { email: { type: Boolean, default: true }, inApp: { type: Boolean, default: true } },
      reports: { email: { type: Boolean, default: true }, inApp: { type: Boolean, default: true } },
    },
  },
  { timestamps: true },
);

notificationPreferenceSchema.index({ userId: 1 }, { unique: true });

export type NotificationPreferenceDocument = InferSchemaType<typeof notificationPreferenceSchema>;

export const NotificationPreferenceModel =
  models.NotificationPreference || model("NotificationPreference", notificationPreferenceSchema);
