# AETHER — API Specification

**Status:** `Contact API implemented — Step 04; frontend integration implemented — Step 06`  
**Governing References:** [`docs/PRD.md`](./PRD.md), [`docs/REQUIREMENTS.md`](./REQUIREMENTS.md), [`docs/ARCHITECTURE.md`](./ARCHITECTURE.md), [`apps/backend/AGENTS.md`](../apps/backend/AGENTS.md)

> **Important:** `POST /api/v1/contact` is implemented and the frontend Contact form is connected. A `202` response means Resend accepted the message, not that it reached the recipient's inbox. Live provider and production deployment verification remain outstanding.

---

## 1. General API Conventions

| Concern | Specification | Status |
| :--- | :--- | :--- |
| **Protocol** | HTTPS required in production (`docs/REQUIREMENTS.md`) | Approved Constraint |
| **Base URL** | Configured in the frontend with `NEXT_PUBLIC_API_URL` (backend origin, no path) | Local placeholder in `apps/frontend/.env.example`; production URL pending |
| **API Versioning** | `/api/v1` | Implemented |
| **Content Type** | `application/json` | Implemented |
| **CORS Policy** | Configured from `FRONTEND_URL`; production origin/deployment remains to be verified | Implemented locally; production deployment pending |
| **Rate Limiting & Spam Protection** | 5 POST submissions per observed client IP in a fixed 15-minute window | Approved and implemented |
| **Request Body Size** | JSON request bodies limited to 16 KiB | Approved and implemented |

---

## 2. Authentication & Authorization

- **Initial MVP:** No authentication required (`docs/PRD.md` Section 10).
- **Auth Headers / Tokens / Session Mechanism:** `PENDING BACKEND DESIGN` (per `apps/backend/AGENTS.md` Section 9, do not introduce JWT, sessions, or OAuth without an approved requirement).

---

## 3. Standard Response & Error Format

- **Requirement (`apps/backend/AGENTS.md` Sections 4 & 10):** Return consistent JSON responses, appropriate HTTP status codes, and safe error messages without exposing stack traces or internal server details in production.
- **Success Response Envelope:** `{ "data": { "message": "Your inquiry has been submitted." } }`, HTTP `202`.
- **Error Response Envelope:** `{ "error": { "code": "...", "message": "...", "details"?: [...] } }`.
- **Standard Error Codes:** `MALFORMED_JSON`, `PAYLOAD_TOO_LARGE`, `VALIDATION_ERROR`, `RATE_LIMIT_EXCEEDED`, `EMAIL_DELIVERY_NOT_CONFIGURED`, `EMAIL_PROVIDER_REJECTED`, `EMAIL_PROVIDER_UNCONFIRMED`, `EMAIL_PROVIDER_UNAVAILABLE`, `EMAIL_PROVIDER_TIMEOUT`, and `INTERNAL_SERVER_ERROR`.

---

## 4. Approved Endpoint Areas

The functional areas below reflect explicitly approved backend capabilities. The Contact endpoint is implemented; no other API routes are in scope.

### 4.1 Service Health Check
- **Status:** Not currently an approved product/API requirement; no health endpoint is proposed in this plan.
- **Method, Path, Request, and Response:** Not defined. Add only if operational/deployment requirements approve it.

### 4.2 Contact Form Submission (`FR-08`)
- **Status:** Implemented using the approved Resend provider configuration.
- **Method & Path:** `POST /api/v1/contact`.
- **Purpose:** Validate and deliver a business inquiry to the configured admin email.
- **Known UI Input Fields (`docs/REQUIREMENTS.md`, `docs/DESIGN.md`):**
  - `name` (required in UI)
  - `email` / Work email (required email format in UI)
  - `company` (optional in UI)
  - `inquiry` / Inquiry type (`demo`, `enterprise`, `partnership`, `general` in Stitch UI)
  - `message` (required in UI)
- **Validation:** Mirrors the existing frontend Zod rules. JSON body limit is 16 KiB; no additional field length limits are imposed.
- **Success Response (`202`):** `{ "data": { "message": "Your inquiry has been submitted." } }` only after Resend returns an accepted email ID.
- **Error Responses:** `400`, `413`, `422`, `429`, `502`, `503`, `504`, or `500` using the common error envelope below.

### 4.3 Demo Request / AI Research Processing (`FR-05`)
- **Status:** No backend endpoint is proposed for the current MVP.
- **Current MVP Behavior:** Handled locally via predefined/simulated responses (`SIMULATED MVP DEMO`); no backend call is made (`docs/PRD.md`, `docs/USER-FLOWS.md`).
- **Future Contract:** Requires separate approval for real AI integration or demo-request capture; do not infer an endpoint from the simulated prompt.

### 4.4 Additional Approved Endpoints
- **Scope:** None currently approved (`apps/backend/AGENTS.md` forbids building unapproved endpoints).
- **Contract:** `PENDING BACKEND DESIGN`

---

## 5. Integration Approval

The Step 04 Contact API contract was approved before implementation. Step 06 connects the shared Home and Contact-page form to this endpoint using the configured public backend origin. The current MVP still requires no database specification or persistence.

---

## 6. Phase 6, Step 01 — Backend API Planning Table

This table records the planning result; the implemented contract is specified in Section 7.

| Feature | Endpoint | HTTP Method | Purpose | Request requirements | Response requirements | Authentication requirement | Validation requirement | Implementation priority |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Contact form submission (admin email delivery) | `POST /api/v1/contact` | `POST` | Validate and deliver a Contact inquiry to the configured admin email | `name`, `email`, optional `company`, `inquiry`, `message`; 16 KiB JSON body cap | HTTP 202 after provider acceptance; failures use safe error envelope | Public; no authentication | Existing frontend Zod constraints | Implemented in Step 04 |
| Demo prompt / research output | No endpoint: current implementation is local-only | N/A | Populate canned sample output and show simulated processing | The UI accepts a prompt and has example prompts; it selects a local canned sample. No request is sent. | Local simulated output only; no backend response contract. | N/A | Existing local non-empty check; server validation is not applicable without an endpoint. | No backend implementation in the current MVP. Revisit only if real AI or request capture is separately approved. |

Static pages, navigation, local workspace tabs, illustrative pricing, and CTA links do not require API endpoints. No health, authentication, billing, or AI endpoint is approved. Production base URL, CORS origin, and trusted-proxy deployment configuration remain pending.

---

## 7. Phase 6, Step 04 — Contact API Contract

The endpoint accepts the fields currently used by the frontend and sends one email to `ADMIN_EMAIL`. It stores no submission data. Resend is the approved provider. The API key and sender/recipient values are supplied only through backend environment configuration.

| Method and path | Request | Validation | Success | Errors | Authentication and abuse controls |
|---|---|---|---|---|---|---|
| `POST /api/v1/contact` | JSON object containing `name`, `email`, optional `company`, `inquiry`, and `message` | `name` and `message` trimmed/non-empty; `email` trimmed/valid; `company` optional string; `inquiry` one of `demo`, `enterprise`, `partnership`, `general`; body max 16 KiB | `202` with `{ "data": { "message": "Your inquiry has been submitted." } }` after Resend confirms acceptance | `400` malformed JSON; `413` body too large; `422` invalid fields; `429` rate limit; `502` provider rejection/network/unconfirmed result; `503` missing email configuration; `504` provider timeout; `500` unexpected error. Common envelope below. | Public, no authentication. 5 requests per observed IP per fixed 15-minute window; draft-8 rate-limit headers report remaining requests and reset time. |

Request:

```json
{
  "name": "Alex Rivera",
  "email": "alex@example.com",
  "company": "Example Co",
  "inquiry": "demo",
  "message": "I would like to request a product walkthrough."
}
```

`company` may be omitted. The response indicates provider acceptance, not final inbox delivery. Do not send simulated Demo prompts to this endpoint. No database or Prisma model is used.

Validation error example:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request validation failed.",
    "details": [
      { "field": "email", "message": "Please enter a valid work email." }
    ]
  }
}
```

Other errors use the same `error` object with a stable `code` and safe `message`; provider details, secrets, and stack traces are not returned.

### Email and Environment

The backend sends both HTML and plain-text content containing the sender name/email, optional company, inquiry category, message, and UTC submission timestamp. User values are escaped in HTML. `to` is set only to `ADMIN_EMAIL`; `from` is the configured verified `EMAIL_FROM`; the validated submitter email is set as `replyTo`.

Required backend settings: `RESEND_API_KEY`, `ADMIN_EMAIL`, and verified `EMAIL_FROM`, plus scaffold settings `PORT`, `NODE_ENV`, and `FRONTEND_URL`. Missing email settings produce `503 EMAIL_DELIVERY_NOT_CONFIGURED`. Resend requests time out after 10 seconds (`504`). A `202` means Resend accepted the request; downstream delivery, spam filtering, and recipient mailbox availability are outside the API's guarantee.

The endpoint applies an in-memory fixed-window limit of 5 requests per observed IP every 15 minutes and a 16 KiB JSON body cap. A `429` response includes draft-8 `RateLimit` and `RateLimit-Policy` headers with remaining quota and reset information, plus `Retry-After` in seconds. Behind a reverse proxy, deployment must configure only trusted proxy hops before relying on client-IP rate limiting; the trust-proxy topology remains deployment-specific.

## 8. Phase 6, Step 05 — Backend Testing & Security Verification

### Passed

- Automated suite: 21 tests passed, including valid requests with and without `company`; missing/invalid fields; empty, malformed, and oversized JSON; validation preventing email calls; 429 behavior; safe 404/500/503 responses; Resend acceptance/rejection/returned and thrown network errors/timeout/missing-configuration cases; recipient, sender, reply-to, subject, text/HTML content, HTML escaping, and environment validation.
- TypeScript typecheck and production build completed successfully.
- `npm audit` reported 0 vulnerabilities.
- Source review confirmed Helmet, disabled `x-powered-by`, configured-origin CORS, the 16 KiB parser limit, Zod request validation, safe centralized errors, categorical failure logs, and no database dependency.
- The rate limiter returned 429 after five accepted test submissions; tests verified the draft-8 policy header, zero remaining requests, reset information, and `Retry-After: 900`.
- Automated email tests use a mocked Resend client; no real messages were sent.

### Failed

- No unresolved test failures. An initial CORS assertion expected no allow-origin header for a disallowed origin; it was corrected to verify the response advertises only the configured frontend origin, never the untrusted origin. A retry-header probe confirmed `Retry-After` is emitted; the final test now asserts its fixed-window value.

### Not tested / deployment verification required

- Real Resend delivery, recipient inbox arrival, sender-domain verification, and production credentials were not tested.
- Production HTTPS/TLS, deployed CORS origin, trusted proxy hops, multi-instance rate limiting, monitoring/log retention, and shutdown under live in-flight traffic require deployment verification.
- Rate limiting uses an in-memory fixed window per process. It is not distributed; without trusted proxy configuration, requests behind a proxy may be grouped under the proxy address. The fixed window reset is tested through standard rate-limit headers and `Retry-After`.
- Local server startup requires `FRONTEND_URL`; the local environment used for the earlier smoke check lacked it. Startup smoke testing used a temporary process override, not a change to the local `.env`.
- The frontend integration is documented in Phase 6, Step 06 below. Production configuration and real provider delivery remain unverified.

## 9. Phase 6, Step 06 — Frontend Contact Integration

The shared Contact form on `/contact` and the Home page submits to the configured backend origin using `POST /api/v1/contact`. Configure `NEXT_PUBLIC_API_URL` in the frontend environment as the backend origin, for example `http://localhost:3001`; do not include the endpoint path. The browser sends only the approved `name`, `email`, optional `company`, `inquiry`, and `message` JSON fields. Email provider credentials and the admin address remain backend-only.

The frontend reuses the existing Zod validation schema before any request. While sending, the submit button and form fields are disabled and an accessible progress status is shown. A success banner (“Your inquiry has been submitted”) is shown and the form resets only for HTTP `202` with the documented `data.message` value. A `422 VALIDATION_ERROR` maps recognized field details to inline errors; other documented server/email errors show a safe message and preserve entered values. Network/configuration failures also preserve the form and can be retried. Invalid forms do not call the API; duplicate submissions are guarded.

For local development, set `NEXT_PUBLIC_API_URL=http://localhost:3001` in `apps/frontend/.env.local` (or the chosen frontend environment file) and set backend `FRONTEND_URL=http://localhost:3000` in `apps/backend/.env`. Start the Express API and Next.js frontend separately. Ensure browser origin and backend CORS `FRONTEND_URL` match exactly. Restart Next.js after changing `NEXT_PUBLIC_API_URL`, because public variables are embedded at build/start time.

### Step 06 verification

- Frontend typecheck, lint, and production build passed.
- Browser verification with mocked API responses confirmed client validation blocks requests, server validation/provider errors are rendered without clearing entered values, network failure is retryable, and `202` displays success and resets fields. A separate browser-to-Express test used the real route/service stack with a delayed mocked email adapter; it verified the payload, CORS, loading/disabled state, one submission on double-click, and reset after 202. No real email was sent.
- Backend regression suite passed (21 tests). Live Resend delivery and production cross-origin deployment were not tested.
- Production backend URL, exact deployed frontend CORS origin, HTTPS/TLS, trusted proxy configuration, and real provider credentials/sender verification remain deployment requirements.
