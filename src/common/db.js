import mongoose from "mongoose";
import { getOrThrowKey } from "../config/config";

export const connectToDatabase = async () => {
  try {
    await mongoose.connect(getOrThrowKey("MONGO_URI"));
    console.log("Connected to the database successfully✅");
  } catch (error) {
    console.error("Database connection failed❌", error.message);
    process.exit(1);
  }
};
