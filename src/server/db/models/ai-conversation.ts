import { model, models, Schema, type InferSchemaType } from "mongoose";

import { userRef } from "@/server/db/models/shared";

const aiConversationSchema = new Schema(
  {
    ...userRef,
    title: { type: String, trim: true },
    archived: { type: Boolean, default: false },
  },
  { timestamps: true },
);

aiConversationSchema.index({ userId: 1, updatedAt: -1 });

export type AIConversationDocument = InferSchemaType<typeof aiConversationSchema>;

export const AIConversationModel = models.AIConversation || model("AIConversation", aiConversationSchema);
