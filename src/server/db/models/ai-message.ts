import { model, models, Schema, type InferSchemaType } from "mongoose";

import { userRef } from "@/server/db/models/shared";

const aiMessageSchema = new Schema(
  {
    ...userRef,
    conversationId: { type: Schema.Types.ObjectId, ref: "AIConversation", required: true, index: true },
    role: { type: String, enum: ["system", "user", "assistant"], required: true },
    content: { type: String, required: true },
    usage: {
      inputTokens: { type: Number, default: 0 },
      outputTokens: { type: Number, default: 0 },
      totalTokens: { type: Number, default: 0 },
    },
    redacted: { type: Boolean, default: false },
  },
  { timestamps: true },
);

aiMessageSchema.index({ userId: 1, conversationId: 1, createdAt: 1 });

export type AIMessageDocument = InferSchemaType<typeof aiMessageSchema>;

export const AIMessageModel = models.AIMessage || model("AIMessage", aiMessageSchema);
