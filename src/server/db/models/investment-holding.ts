import { model, models, Schema, type InferSchemaType } from "mongoose";

import { userRef } from "@/server/db/models/shared";

const investmentHoldingSchema = new Schema(
  {
    ...userRef,
    portfolioId: { type: Schema.Types.ObjectId, ref: "Portfolio" },
    assetType: {
      type: String,
      enum: ["stock", "mutual_fund", "etf", "gold", "crypto", "fixed_deposit", "other"],
      required: true,
    },
    symbol: { type: String, required: true, trim: true },
    units: { type: Number, required: true, min: 0 },
    avgCost: { type: Number, required: true, min: 0 },
    currentPrice: { type: Number, required: true, min: 0 },
    valuationMeta: {
      marketDataProvider: { type: String },
      priceAsOf: { type: Date },
      delayed: { type: Boolean, default: false },
    },
  },
  { timestamps: true },
);

investmentHoldingSchema.index({ userId: 1, assetType: 1, symbol: 1 });

export type InvestmentHoldingDocument = InferSchemaType<typeof investmentHoldingSchema>;

export const InvestmentHoldingModel =
  models.InvestmentHolding || model("InvestmentHolding", investmentHoldingSchema);
