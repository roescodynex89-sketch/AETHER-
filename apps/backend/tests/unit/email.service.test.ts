import assert from "node:assert/strict";
import { test } from "node:test";
import type { ContactSubmission } from "../../src/modules/contact/contact.types";
import {
  ResendEmailService,
  type ResendEmailClient,
} from "../../src/services/email/email.service";

const configuration = {
  RESEND_API_KEY: "test-resend-key",
  ADMIN_EMAIL: "admin@example.com",
  EMAIL_FROM: "verified@example.com",
};

const submission: ContactSubmission = {
  name: "<script>alert('x')</script>",
  email: "visitor@example.com",
  company: "<Example & Co>",
  inquiry: "enterprise",
  message: "<img src=x onerror=alert(1)>",
};

test("sends a complete escaped contact email only to the configured admin", async () => {
  let sentPayload: Parameters<ResendEmailClient["emails"]["send"]>[0] | undefined;
  let signal: AbortSignal | undefined;
  const client: ResendEmailClient = {
    emails: {
      async send(payload, requestOptions) {
        sentPayload = payload;
        signal = requestOptions?.signal ?? undefined;
        return {
          data: { id: "email-accepted" },
          error: null,
          headers: null,
        };
      },
    },
  };

  const service = new ResendEmailService(configuration, client);
  await service.sendContactSubmission(submission);

  assert.ok(sentPayload);
  if (
    typeof sentPayload.html !== "string" ||
    typeof sentPayload.text !== "string"
  ) {
    throw new Error("Expected both HTML and plain-text email content.");
  }

  assert.deepEqual(sentPayload.to, [configuration.ADMIN_EMAIL]);
  assert.equal(sentPayload.from, configuration.EMAIL_FROM);
  assert.equal(sentPayload.replyTo, submission.email);
  assert.equal(
    sentPayload.subject,
    "New AETHER contact inquiry - Enterprise Inquiry",
  );
  assert.match(sentPayload.html, /&lt;script&gt;/);
  assert.match(sentPayload.html, /&lt;Example &amp; Co&gt;/);
  assert.match(sentPayload.html, /&lt;img src=x onerror=alert\(1\)&gt;/);
  assert.doesNotMatch(sentPayload.html, /<script>alert/);
  assert.doesNotMatch(sentPayload.html, /<img src=x/);
  assert.match(sentPayload.html, /&#39;/);
  assert.match(sentPayload.text, /Name: <script>alert\('x'\)<\/script>/);
  assert.match(sentPayload.text, /Company: <Example & Co>/);
  assert.match(sentPayload.text, /Inquiry: Enterprise Inquiry/);
  assert.match(
    sentPayload.text,
    /Message:\n<img src=x onerror=alert\(1\)>/,
  );
  assert.match(
    sentPayload.text,
    /Submitted at: \d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z \(UTC\)/,
  );
  assert.ok(signal);
});

test("provider rejection is mapped to a safe error", async () => {
  const client: ResendEmailClient = {
    emails: {
      async send() {
        return {
          data: null,
          error: {
            name: "invalid_api_key",
            message: "secret provider detail",
            statusCode: 401,
          },
          headers: null,
        };
      },
    },
  };

  await assert.rejects(
    new ResendEmailService(configuration, client).sendContactSubmission(
      submission,
    ),
    (error: unknown) =>
      error instanceof Error &&
      error.name === "AppError" &&
      "statusCode" in error &&
      error.statusCode === 502 &&
      error.message ===
        "Contact email could not be sent. Please try again later." &&
      !error.message.includes("secret provider detail"),
  );
});

test("provider timeout is mapped to a gateway timeout", async () => {
  const client: ResendEmailClient = {
    emails: {
      async send() {
        throw new DOMException("provider timeout details", "TimeoutError");
      },
    },
  };

  await assert.rejects(
    new ResendEmailService(configuration, client).sendContactSubmission(
      submission,
    ),
    (error: unknown) =>
      error instanceof Error &&
      error.name === "AppError" &&
      "statusCode" in error &&
      error.statusCode === 504 &&
      error.message ===
        "Contact email delivery timed out. Please try again.",
  );
});

test("provider network errors are mapped without exposing provider details", async () => {
  const client: ResendEmailClient = {
    emails: {
      async send() {
        return {
          data: null,
          error: {
            name: "application_error",
            message: "secret transport details",
            statusCode: null,
          },
          headers: null,
        };
      },
    },
  };

  await assert.rejects(
    new ResendEmailService(configuration, client).sendContactSubmission(
      submission,
    ),
    (error: unknown) =>
      error instanceof Error &&
      error.name === "AppError" &&
      "statusCode" in error &&
      error.statusCode === 502 &&
      error.message ===
        "Contact email could not be sent. Please try again later.",
  );
});

test("thrown network errors are mapped without exposing provider details", async () => {
  const client: ResendEmailClient = {
    emails: {
      async send() {
        throw new Error("secret transport details");
      },
    },
  };

  await assert.rejects(
    new ResendEmailService(configuration, client).sendContactSubmission(
      submission,
    ),
    (error: unknown) =>
      error instanceof Error &&
      error.name === "AppError" &&
      "statusCode" in error &&
      error.statusCode === 502 &&
      error.message ===
        "Contact email could not be sent. Please try again later." &&
      !error.message.includes("secret transport details"),
  );
});

test("missing provider configuration is explicit and makes no provider call", async () => {
  const incompleteConfigurations = [
    { ...configuration, RESEND_API_KEY: undefined },
    { ...configuration, ADMIN_EMAIL: undefined },
    { ...configuration, EMAIL_FROM: undefined },
  ];

  for (const incompleteConfiguration of incompleteConfigurations) {
    let calls = 0;
    const client: ResendEmailClient = {
      emails: {
        async send() {
          calls += 1;
          return {
            data: { id: "unexpected" },
            error: null,
            headers: null,
          };
        },
      },
    };

    await assert.rejects(
      new ResendEmailService(
        incompleteConfiguration,
        client,
      ).sendContactSubmission(submission),
      (error: unknown) =>
        error instanceof Error &&
        error.name === "AppError" &&
        "statusCode" in error &&
        error.statusCode === 503,
    );
    assert.equal(calls, 0);
  }
});
