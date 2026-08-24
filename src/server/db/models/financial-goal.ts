import { model, models, Schema, type InferSchemaType } from "mongoose";

import { userRef } from "@/server/db/models/shared";

const financialGoalSchema = new Schema(
  {
    ...userRef,
    name: { type: String, required: true, trim: true },
    targetAmount: { type: Number, required: true, min: 0 },
    currentAmount: { type: Number, required: true, default: 0, min: 0 },
    targetDate: { type: Date, required: true },
    strategy: {
      monthlyContributionTarget: { type: Number, min: 0 },
      weeklyContributionTarget: { type: Number, min: 0 },
    },
    status: { type: String, enum: ["active", "paused", "completed"], default: "active" },
  },
  { timestamps: true },
);

financialGoalSchema.index({ userId: 1, status: 1, targetDate: 1 });

export type FinancialGoalDocument = InferSchemaType<typeof financialGoalSchema>;

export const FinancialGoalModel = models.FinancialGoal || model("FinancialGoal", financialGoalSchema);
