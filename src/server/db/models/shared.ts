import { Schema, Types } from "mongoose";

export const userRef = {
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
  },
};

export type UserObjectId = Types.ObjectId;
