import { model, models, Schema, type InferSchemaType } from "mongoose";

import { userRef } from "@/server/db/models/shared";

const transactionSchema = new Schema(
  {
    ...userRef,
    accountId: { type: Schema.Types.ObjectId, ref: "Account", required: true, index: true },
    type: { type: String, enum: ["income", "expense", "transfer"], required: true },
    amount: { type: Number, required: true, min: 0 },
    currency: { type: String, required: true, default: "INR" },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category", index: true },
    merchant: { type: String, trim: true },
    description: { type: String, trim: true },
    notes: { type: String, trim: true },
    tags: [{ type: String, trim: true }],
    date: { type: Date, required: true, index: true },
    recurringMeta: {
      recurringTransactionId: { type: Schema.Types.ObjectId, ref: "RecurringTransaction" },
      generatedFromSchedule: { type: Boolean, default: false },
    },
    transferGroupId: { type: String, index: true },
  },
  { timestamps: true },
);

transactionSchema.index({ userId: 1, date: -1 });
transactionSchema.index({ userId: 1, type: 1, categoryId: 1, date: -1 });

export type TransactionDocument = InferSchemaType<typeof transactionSchema>;

export const TransactionModel = models.Transaction || model("Transaction", transactionSchema);
