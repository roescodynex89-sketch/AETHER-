import cors from "cors";
import express from "express";
import helmet from "helmet";
import type { Environment } from "./config/env";
import { errorHandler } from "./middleware/error-handler";
import { notFound } from "./middleware/not-found";
import { createContactRateLimiter } from "./modules/contact/contact.rate-limit";
import { createApiRouter } from "./routes";
import { ResendEmailService } from "./services/email/email.service";
import type { EmailService } from "./services/email/email.interface";

type AppConfiguration = Pick<
  Environment,
  "FRONTEND_URL" | "RESEND_API_KEY" | "ADMIN_EMAIL" | "EMAIL_FROM"
>;

export function createApp(
  configuration: AppConfiguration,
  emailService: EmailService = new ResendEmailService(configuration),
) {
  const app = express();

  app.disable("x-powered-by");
  app.use(helmet());
  app.use(cors({ origin: new URL(configuration.FRONTEND_URL).origin }));
  app.post("/api/v1/contact", createContactRateLimiter());
  app.use(express.json({ limit: "16kb" }));
  app.use("/api/v1", createApiRouter(emailService));
  app.use(notFound);
  app.use(errorHandler);

  return app;
}
