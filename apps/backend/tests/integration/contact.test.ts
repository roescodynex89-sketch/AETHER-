import assert from "node:assert/strict";
import { once } from "node:events";
import type { Server } from "node:http";
import { test } from "node:test";
import { createApp } from "../../src/app";
import type { ContactSubmission } from "../../src/modules/contact/contact.types";
import type { EmailService } from "../../src/services/email/email.interface";

const frontendUrl = "http://localhost:3000";

async function withServer(
  emailService: EmailService | undefined,
  run: (baseUrl: string) => Promise<void>,
): Promise<void> {
  const app = emailService
    ? createApp({ FRONTEND_URL: frontendUrl }, emailService)
    : createApp({ FRONTEND_URL: frontendUrl });
  const server = app.listen(0);
  await once(server, "listening");

  try {
    const address = server.address();
    if (!address || typeof address === "string") {
      throw new Error("Expected the test server to listen on a TCP address.");
    }

    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    await closeServer(server);
  }
}

function closeServer(server: Server): Promise<void> {
  return new Promise((resolve, reject) => {
    server.close((error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
}

function validSubmission(
  overrides: Partial<ContactSubmission> = {},
): ContactSubmission {
  return {
    name: "Alex Rivera",
    email: "alex@example.com",
    inquiry: "demo",
    message: "Please contact me.",
    ...overrides,
  };
}

function jsonRequest(body: unknown): RequestInit {
  return {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: frontendUrl,
    },
    body: JSON.stringify(body),
  };
}

test("valid submissions return accepted and preserve optional company behavior", async () => {
  const submissions: ContactSubmission[] = [];
  const emailService: EmailService = {
    async sendContactSubmission(submission) {
      submissions.push(submission);
    },
  };

  await withServer(emailService, async (baseUrl) => {
    const withoutCompany = await fetch(
      `${baseUrl}/api/v1/contact`,
      jsonRequest(validSubmission()),
    );
    assert.equal(withoutCompany.status, 202);
    assert.deepEqual(await withoutCompany.json(), {
      data: { message: "Your inquiry has been submitted." },
    });
    assert.equal(
      withoutCompany.headers.get("access-control-allow-origin"),
      frontendUrl,
    );
    assert.equal(withoutCompany.headers.get("x-content-type-options"), "nosniff");

    const disallowedPreflight = await fetch(`${baseUrl}/api/v1/contact`, {
      method: "OPTIONS",
      headers: {
        origin: "http://untrusted.example",
        "access-control-request-method": "POST",
      },
    });
    assert.equal(
      disallowedPreflight.headers.get("access-control-allow-origin"),
      frontendUrl,
    );
    assert.notEqual(
      disallowedPreflight.headers.get("access-control-allow-origin"),
      "http://untrusted.example",
    );

    const withCompany = await fetch(
      `${baseUrl}/api/v1/contact`,
      jsonRequest(validSubmission({ company: "Example Co" })),
    );
    assert.equal(withCompany.status, 202);
    assert.equal(submissions.length, 2);
    assert.equal(submissions[0].company, undefined);
    assert.equal(submissions[1].company, "Example Co");
  });
});

test("invalid and incomplete submissions never trigger email delivery", async (t) => {
  const cases: Array<{ name: string; body: unknown }> = [
    {
      name: "missing name",
      body: {
        email: "alex@example.com",
        inquiry: "demo",
        message: "Please contact me.",
      },
    },
    {
      name: "missing email",
      body: { name: "Alex", inquiry: "demo", message: "Please contact me." },
    },
    {
      name: "invalid email",
      body: { ...validSubmission(), email: "not-an-email" },
    },
    {
      name: "missing inquiry",
      body: {
        name: "Alex",
        email: "alex@example.com",
        message: "Please contact me.",
      },
    },
    {
      name: "invalid inquiry",
      body: { ...validSubmission(), inquiry: "unsupported" },
    },
    {
      name: "missing message",
      body: { name: "Alex", email: "alex@example.com", inquiry: "demo" },
    },
    { name: "empty request body", body: "" },
  ];

  for (const example of cases) {
    await t.test(example.name, async () => {
      let submissions = 0;
      const emailService: EmailService = {
        async sendContactSubmission() {
          submissions += 1;
        },
      };

      await withServer(emailService, async (baseUrl) => {
        const request =
          example.body === ""
            ? {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: "",
              }
            : jsonRequest(example.body);
        const response = await fetch(`${baseUrl}/api/v1/contact`, request);
        const body = await response.json();

        assert.equal(response.status, 422);
        assert.equal(body.error.code, "VALIDATION_ERROR");
        assert.equal(submissions, 0);
      });
    });
  }
});

test("malformed and oversized JSON receive safe errors", async () => {
  await withServer(undefined, async (baseUrl) => {
    const malformed = await fetch(`${baseUrl}/api/v1/contact`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{",
    });
    assert.equal(malformed.status, 400);
    assert.deepEqual(await malformed.json(), {
      error: {
        code: "MALFORMED_JSON",
        message: "Request body must be valid JSON.",
      },
    });

    const oversized = await fetch(`${baseUrl}/api/v1/contact`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message: "x".repeat(17 * 1024) }),
    });
    assert.equal(oversized.status, 413);
    assert.deepEqual(await oversized.json(), {
      error: {
        code: "PAYLOAD_TOO_LARGE",
        message: "Request body must not exceed 16 KiB.",
      },
    });
  });
});

test("contact submission is rate limited to five requests per window", async () => {
  let submissions = 0;
  const emailService: EmailService = {
    async sendContactSubmission() {
      submissions += 1;
    },
  };

  await withServer(emailService, async (baseUrl) => {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const response = await fetch(
        `${baseUrl}/api/v1/contact`,
        jsonRequest(validSubmission()),
      );
      assert.equal(response.status, 202);
    }

    const limited = await fetch(
      `${baseUrl}/api/v1/contact`,
      jsonRequest(validSubmission()),
    );
    assert.equal(limited.status, 429);
    assert.match(limited.headers.get("ratelimit") ?? "", /r=0/);
    assert.match(limited.headers.get("ratelimit") ?? "", /t=\d+/);
    assert.match(limited.headers.get("ratelimit-policy") ?? "", /w=900/);
    assert.equal(limited.headers.get("retry-after"), "900");
    assert.deepEqual(await limited.json(), {
      error: {
        code: "RATE_LIMIT_EXCEEDED",
        message: "Too many contact submissions. Please try again later.",
      },
    });
    assert.equal(submissions, 5);
  });
});

test("missing email configuration does not return a false success", async () => {
  await withServer(undefined, async (baseUrl) => {
    const response = await fetch(
      `${baseUrl}/api/v1/contact`,
      jsonRequest(validSubmission()),
    );
    assert.equal(response.status, 503);
    assert.deepEqual(await response.json(), {
      error: {
        code: "EMAIL_DELIVERY_NOT_CONFIGURED",
        message: "Contact email delivery is temporarily unavailable.",
      },
    });
  });
});

test("unexpected email errors return a safe server response", async () => {
  const emailService: EmailService = {
    async sendContactSubmission() {
      throw new Error("internal provider details");
    },
  };

  await withServer(emailService, async (baseUrl) => {
    const response = await fetch(
      `${baseUrl}/api/v1/contact`,
      jsonRequest(validSubmission()),
    );
    const body = await response.json();

    assert.equal(response.status, 500);
    assert.deepEqual(body, {
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: "An unexpected error occurred.",
      },
    });
    assert.equal(
      JSON.stringify(body).includes("internal provider details"),
      false,
    );
  });
});

test("unregistered routes keep the safe not-found response", async () => {
  await withServer(undefined, async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/v1/not-a-route`);

    assert.equal(response.status, 404);
    assert.deepEqual(await response.json(), {
      error: {
        code: "NOT_FOUND",
        message: "The requested resource was not found.",
      },
    });
  });
});
