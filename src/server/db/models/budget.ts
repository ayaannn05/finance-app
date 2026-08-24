import { model, models, Schema, type InferSchemaType } from "mongoose";

import { userRef } from "@/server/db/models/shared";

const budgetSchema = new Schema(
  {
    ...userRef,
    name: { type: String, required: true, trim: true },
    scope: { type: String, enum: ["monthly", "category", "custom"], required: true },
    amount: { type: Number, required: true, min: 0 },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category" },
    periodStart: { type: Date, required: true },
    periodEnd: { type: Date, required: true },
    thresholds: {
      warning: { type: Number, default: 70 },
      critical: { type: Number, default: 90 },
    },
    status: { type: String, enum: ["active", "archived"], default: "active" },
  },
  { timestamps: true },
);

budgetSchema.index({ userId: 1, periodStart: 1, periodEnd: 1, status: 1 });

export type BudgetDocument = InferSchemaType<typeof budgetSchema>;

export const BudgetModel = models.Budget || model("Budget", budgetSchema);
