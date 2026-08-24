import { model, models, Schema, type InferSchemaType } from "mongoose";

import { userRef } from "@/server/db/models/shared";

const portfolioSchema = new Schema(
  {
    ...userRef,
    name: { type: String, required: true, trim: true },
    baseCurrency: { type: String, required: true, default: "INR" },
    status: { type: String, enum: ["active", "archived"], default: "active" },
  },
  { timestamps: true },
);

portfolioSchema.index({ userId: 1, status: 1 });

export type PortfolioDocument = InferSchemaType<typeof portfolioSchema>;

export const PortfolioModel = models.Portfolio || model("Portfolio", portfolioSchema);
