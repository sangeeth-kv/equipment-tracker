import express from "express";
import helmet from "helmet";
import { corsMiddleware } from "./middlewares/corsMiddleware.js";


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

export default app;