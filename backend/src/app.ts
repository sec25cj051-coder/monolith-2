import "express-async-errors";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import cookieParser from "cookie-parser";
import { env } from "./config/env";
import { errorHandler, notFound } from "./middleware/error";

import authRoutes from "./routes/auth.routes";
import reportRoutes from "./routes/report.routes";
import ocrRoutes from "./routes/ocr.routes";
import translationRoutes from "./routes/translation.routes";
import voiceRoutes from "./routes/voice.routes";
import medicalRoutes from "./routes/medical.routes";
import notificationRoutes from "./routes/notification.routes";
import consentRoutes from "./routes/consent.routes";
import caregiverRoutes from "./routes/caregiver.routes";
import userRoutes from "./routes/user.routes";

export function createApp() {
  const app = express();

  app.set("trust proxy", 1);

  app.use(helmet());
  app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());

  const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 500, standardHeaders: true, legacyHeaders: false });
  app.use("/api", apiLimiter);

  app.get("/health", (_req, res) => res.json({ status: "ok", service: "caretrail-backend" }));

  app.use("/api/auth", authRoutes);
  app.use("/api/reports", reportRoutes);
  app.use("/api/ocr", ocrRoutes);
  app.use("/api/translation", translationRoutes);
  app.use("/api/voice", voiceRoutes);
  app.use("/api/medical", medicalRoutes);
  app.use("/api/notifications", notificationRoutes);
  app.use("/api/consent", consentRoutes);
  app.use("/api/caregiver", caregiverRoutes);
  app.use("/api/user", userRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
