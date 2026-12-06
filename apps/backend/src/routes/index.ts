import { Router } from "express";
import { createContactRouter } from "../modules/contact/contact.routes";
import type { EmailService } from "../services/email/email.interface";

export function createApiRouter(emailService: EmailService) {
  const apiRouter = Router();

  apiRouter.use("/contact", createContactRouter(emailService));

  return apiRouter;
}
