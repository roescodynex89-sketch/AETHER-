import { Resend } from "resend";
import type { CreateEmailOptions } from "resend";
import { AppError } from "../../lib/app-error";
import type { ContactSubmission } from "../../modules/contact/contact.types";
import type { Environment } from "../../config/env";
import { createContactEmailContent } from "./contact-template";
import type { EmailService } from "./email.interface";

type EmailConfiguration = Pick<
  Environment,
  "RESEND_API_KEY" | "ADMIN_EMAIL" | "EMAIL_FROM"
>;

export interface ResendEmailClient {
  emails: Pick<Resend["emails"], "send">;
}

const providerTimeoutMs = 10_000;

export class ResendEmailService implements EmailService {
  constructor(
    private readonly configuration: EmailConfiguration,
    private readonly client?: ResendEmailClient,
  ) {}

  async sendContactSubmission(submission: ContactSubmission): Promise<void> {
    const configuration = this.getRequiredConfiguration();
    const message = createContactEmailContent(submission, new Date());
    const payload: CreateEmailOptions = {
      from: configuration.from,
      to: [configuration.to],
      replyTo: submission.email,
      subject: message.subject,
      html: message.html,
      text: message.text,
    };
    const signal = AbortSignal.timeout(providerTimeoutMs);

    try {
      const client =
        this.client ?? new Resend(configuration.apiKey);
      const response = await client.emails.send(payload, { signal });

      if (response.error) {
        if (response.error.statusCode === null) {
          if (signal.aborted) {
            this.logFailure("timeout");
            throw new AppError(
              504,
              "EMAIL_PROVIDER_TIMEOUT",
              "Contact email delivery timed out. Please try again.",
            );
          }

          this.logFailure("network_error");
          throw new AppError(
            502,
            "EMAIL_PROVIDER_UNAVAILABLE",
            "Contact email could not be sent. Please try again later.",
          );
        }

        this.logFailure("provider_rejected");
        throw new AppError(
          502,
          "EMAIL_PROVIDER_REJECTED",
          "Contact email could not be sent. Please try again later.",
        );
      }

      if (!response.data.id) {
        this.logFailure("provider_unconfirmed");
        throw new AppError(
          502,
          "EMAIL_PROVIDER_UNCONFIRMED",
          "Contact email could not be confirmed. Please try again later.",
        );
      }
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }

      if (signal.aborted || isTimeoutError(error)) {
        this.logFailure("timeout");
        throw new AppError(
          504,
          "EMAIL_PROVIDER_TIMEOUT",
          "Contact email delivery timed out. Please try again.",
        );
      }

      this.logFailure("network_error");
      throw new AppError(
        502,
        "EMAIL_PROVIDER_UNAVAILABLE",
        "Contact email could not be sent. Please try again later.",
      );
    }
  }

  private getRequiredConfiguration(): {
    apiKey: string;
    to: string;
    from: string;
  } {
    const { RESEND_API_KEY, ADMIN_EMAIL, EMAIL_FROM } = this.configuration;

    if (!RESEND_API_KEY || !ADMIN_EMAIL || !EMAIL_FROM) {
      throw new AppError(
        503,
        "EMAIL_DELIVERY_NOT_CONFIGURED",
        "Contact email delivery is temporarily unavailable.",
      );
    }

    return {
      apiKey: RESEND_API_KEY,
      to: ADMIN_EMAIL,
      from: EMAIL_FROM,
    };
  }

  private logFailure(reason: string): void {
    console.error(
      JSON.stringify({
        level: "error",
        event: "contact_email_delivery_failed",
        reason,
      }),
    );
  }
}

function isTimeoutError(error: unknown): boolean {
  return error instanceof Error && error.name === "TimeoutError";
}
