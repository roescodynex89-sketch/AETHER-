import { Router } from "express";
import { createContactController } from "./contact.controller";
import { contactSchema } from "./contact.schema";
import { validateBody } from "../../middleware/validate-body";
import { ContactService } from "./contact.service";
import type { EmailService } from "../../services/email/email.interface";

export function createContactRouter(emailService: EmailService) {
  const contactRouter = Router();
  const contactService = new ContactService(emailService);

  contactRouter.post(
    "/",
    validateBody(contactSchema),
    createContactController(contactService),
  );

  return contactRouter;
}
