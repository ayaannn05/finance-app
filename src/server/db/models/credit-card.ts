import { model, models, Schema, type InferSchemaType } from "mongoose";

import { userRef } from "@/server/db/models/shared";

const creditCardSchema = new Schema(
  {
    ...userRef,
    accountId: { type: Schema.Types.ObjectId, ref: "Account" },
    provider: { type: String, required: true, trim: true },
    nickname: { type: String, required: true, trim: true },
    last4: { type: String, required: true, match: /^\d{4}$/ },
    creditLimit: { type: Number, required: true, min: 0 },
    currentBalance: { type: Number, required: true, default: 0, min: 0 },
    billingDate: { type: Number, required: true, min: 1, max: 31 },
    dueDate: { type: Number, required: true, min: 1, max: 31 },
    minimumPayment: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ["active", "closed"], default: "active" },
  },
  { timestamps: true },
);

creditCardSchema.index({ userId: 1, status: 1, dueDate: 1 });

export type CreditCardDocument = InferSchemaType<typeof creditCardSchema>;

export const CreditCardModel = models.CreditCard || model("CreditCard", creditCardSchema);
