import type { ContactSubmission } from "./contact.types";
import type { EmailService } from "../../services/email/email.interface";

export class ContactService {
  constructor(private readonly emailService: EmailService) {}

  submit(submission: ContactSubmission): Promise<void> {
    return this.emailService.sendContactSubmission(submission);
  }
}
