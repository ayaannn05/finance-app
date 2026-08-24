import { model, models, Schema, type InferSchemaType } from "mongoose";

const userSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, index: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    emailVerifiedAt: { type: Date, default: null },
    twoFactorEnabled: { type: Boolean, default: false },
    profile: {
      firstName: { type: String, trim: true },
      lastName: { type: String, trim: true },
      avatarUrl: { type: String, trim: true },
    },
    preferences: {
      currency: { type: String, default: "INR" },
      locale: { type: String, default: "en-IN" },
      theme: { type: String, enum: ["light", "dark", "system"], default: "system" },
    },
    security: {
      failedLoginCount: { type: Number, default: 0 },
      lockoutUntil: { type: Date, default: null },
      passwordChangedAt: { type: Date, default: Date.now },
    },
  },
  { timestamps: true },
);

export type UserDocument = InferSchemaType<typeof userSchema>;

export const UserModel = models.User || model("User", userSchema);
