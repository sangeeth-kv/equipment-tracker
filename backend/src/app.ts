import express from "express";
import helmet from "helmet";
import { corsMiddleware } from "./middlewares/corsMiddleware.js";
import { errorHandle } from "./middlewares/errorHandlerMiddleware.js";
import {createEquipmentRouter} from "./routes/equipment.routes.js";
import type { Server } from "socket.io";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js"
import { authenticate } from "./middlewares/authMiddleware.js";

const app = express();
app.use(corsMiddleware);

app.use(helmet());

app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

app.get("/health", (req, res) => {
  res.json({
    "success":true,
    "message":"API ruinning"
  })
});



export const registerRoutes = (io: Server) => {

    app.use("/api/auth", authRoutes);
    app.use("/api/equipment",authenticate,createEquipmentRouter(io));

    app.use(errorHandle);
};





export default app;