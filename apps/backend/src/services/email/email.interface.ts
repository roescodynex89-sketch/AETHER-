import type { ContactSubmission } from "../../modules/contact/contact.types";

export interface EmailService {
  sendContactSubmission(submission: ContactSubmission): Promise<void>;
}
