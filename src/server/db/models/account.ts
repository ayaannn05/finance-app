import { model, models, Schema, type InferSchemaType } from "mongoose";

import { userRef } from "@/server/db/models/shared";

const accountSchema = new Schema(
  {
    ...userRef,
    name: { type: String, required: true, trim: true },
    type: {
      type: String,
      required: true,
      enum: ["bank", "cash", "savings", "wallet", "credit_card", "investment"],
    },
    currentBalance: { type: Number, required: true, default: 0 },
    currency: { type: String, required: true, default: "INR" },
    institutionName: { type: String, trim: true },
    lastUpdatedAt: { type: Date, default: Date.now },
    status: { type: String, enum: ["active", "archived"], default: "active" },
  },
  { timestamps: true },
);

accountSchema.index({ userId: 1, type: 1, status: 1 });

export type AccountDocument = InferSchemaType<typeof accountSchema>;

export const AccountModel = models.Account || model("Account", accountSchema);
