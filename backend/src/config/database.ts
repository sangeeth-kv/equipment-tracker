import mongoose from "mongoose";
import { env } from "./env.js";


mongoose.connection.on("connected", () => console.log("MongoDB connected"));
mongoose.connection.on("error", (err) => console.error("MongoDB error:", err));
mongoose.connection.on("disconnected", () => {
    console.warn("MongoDB disconnected");
});


export const connectDB = async (): Promise<void> => {
    await mongoose.connect(env.MONGO_URI);
};


export async function disconnectDB(): Promise<void>{
  await mongoose.disconnect();
}
