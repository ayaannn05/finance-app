import mongoose from "mongoose";

import { env } from "@/config/env";

const globalWithMongoose = globalThis as typeof globalThis & {
  mongooseConnection?: typeof mongoose | null;
  mongoosePromise?: Promise<typeof mongoose> | null;
};

export const connectToDatabase = async () => {
  if (globalWithMongoose.mongooseConnection) {
    return globalWithMongoose.mongooseConnection;
  }

  if (!globalWithMongoose.mongoosePromise) {
    globalWithMongoose.mongoosePromise = mongoose.connect(env.MONGODB_URI, {
      dbName: env.MONGODB_DB_NAME,
      autoIndex: true,
      serverSelectionTimeoutMS: 10_000,
    });
  }

  globalWithMongoose.mongooseConnection = await globalWithMongoose.mongoosePromise;
  return globalWithMongoose.mongooseConnection;
};
