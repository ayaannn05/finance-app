import { model, models, Schema, type InferSchemaType } from "mongoose";

import { userRef } from "@/server/db/models/shared";

const notificationSchema = new Schema(
  {
    ...userRef,
    type: {
      type: String,
      enum: [
        "budget_exceeded",
        "budget_warning",
        "upcoming_bill",
        "credit_card_due",
        "goal_milestone",
        "recurring_payment",
        "unusual_spending",
        "monthly_report",
        "new_device_login",
        "password_changed",
        "security_alert",
      ],
      required: true,
    },
    channel: { type: String, enum: ["in_app", "email", "push"], default: "in_app" },
    status: { type: String, enum: ["unread", "read", "dismissed"], default: "unread" },
    payload: { type: Schema.Types.Mixed, default: {} },
    readAt: { type: Date, default: null },
  },
  { timestamps: true },
);

notificationSchema.index({ userId: 1, status: 1, createdAt: -1 });

export type NotificationDocument = InferSchemaType<typeof notificationSchema>;

export const NotificationModel = models.Notification || model("Notification", notificationSchema);
