import express from "express";
import helmet from "helmet";
import { corsMiddleware } from "./middlewares/corsMiddleware.js";
import { errorHandle } from "./middlewares/errorHandlerMiddleware.js";
import {createEquipmentRouter} from "./routes/equipment.routes.js";
import type { Server } from "socket.io";

const app = express();
app.use(corsMiddleware);

app.use(helmet());

app.use(express.json({ limit: '1mb' }));

app.get("/health", (req, res) => {
  res.json({
    "success":true,
    "message":"API ruinning"
  })
});


export const registerRoutes = (io: Server) => {
    
    app.use("/api/equipment", createEquipmentRouter(io));

    app.use(errorHandle);
};



export default app;