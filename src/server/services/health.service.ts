import { connectToDatabase } from "@/server/db/connection";

export const checkSystemHealth = async () => {
  const db = await connectToDatabase();

  return {
    status: "ok",
    timestamp: new Date().toISOString(),
    database: db.connection.readyState === 1 ? "connected" : "disconnected",
  };
};
