import { model, models, Schema, type InferSchemaType } from "mongoose";

import { userRef } from "@/server/db/models/shared";

const recurringTransactionSchema = new Schema(
  {
    ...userRef,
    name: { type: String, required: true, trim: true },
    schedule: {
      frequency: { type: String, enum: ["daily", "weekly", "monthly", "yearly", "custom"], required: true },
      interval: { type: Number, default: 1, min: 1 },
      cronExpression: { type: String },
    },
    template: {
      accountId: { type: Schema.Types.ObjectId, ref: "Account", required: true },
      categoryId: { type: Schema.Types.ObjectId, ref: "Category" },
      amount: { type: Number, required: true, min: 0 },
      type: { type: String, enum: ["income", "expense", "transfer"], required: true },
      description: { type: String },
    },
    nextRunAt: { type: Date, required: true, index: true },
    idempotencyKeySeed: { type: String, required: true, index: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

recurringTransactionSchema.index({ userId: 1, active: 1, nextRunAt: 1 });

export type RecurringTransactionDocument = InferSchemaType<typeof recurringTransactionSchema>;

export const RecurringTransactionModel =
  models.RecurringTransaction || model("RecurringTransaction", recurringTransactionSchema);
