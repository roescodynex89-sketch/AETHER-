import assert from "node:assert/strict";
import { test } from "node:test";
import { getEnvironment } from "../../src/config/env";

test("environment requires a valid frontend origin and accepts optional email settings", () => {
  assert.throws(() =>
    getEnvironment({
      NODE_ENV: "test",
      PORT: "3001",
    }),
  );

  const environment = getEnvironment({
    NODE_ENV: "test",
    PORT: "3001",
    FRONTEND_URL: "http://localhost:3000",
    RESEND_API_KEY: "test-resend-key",
    ADMIN_EMAIL: "admin@example.com",
    EMAIL_FROM: "verified@example.com",
  });

  assert.equal(environment.FRONTEND_URL, "http://localhost:3000");
  assert.equal(environment.ADMIN_EMAIL, "admin@example.com");
  assert.equal(environment.EMAIL_FROM, "verified@example.com");
});
