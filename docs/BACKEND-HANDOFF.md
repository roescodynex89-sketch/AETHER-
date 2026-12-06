# AETHER — Backend Handoff Specification

**Status:** `STEP 06 FRONTEND CONTACT INTEGRATION IMPLEMENTED` (Production Deployment Verification Remains Pending)
**Governing References:** [`AGENTS.md`](../AGENTS.md), [`apps/frontend/AGENTS.md`](../apps/frontend/AGENTS.md), [`apps/backend/AGENTS.md`](../apps/backend/AGENTS.md), [`docs/PRD.md`](./PRD.md), [`docs/REQUIREMENTS.md`](./REQUIREMENTS.md), [`docs/ARCHITECTURE.md`](./ARCHITECTURE.md), [`docs/API.md`](./API.md)

---

## 1. Frontend & Backend Responsibilities

### Frontend Responsibilities (`apps/frontend`)
- Render all seven approved pages (`/`, `/product`, `/solutions`, `/demo`, `/pricing`, `/about`, `/contact`) in faithful alignment with [`docs/DESIGN.md`](./DESIGN.md) and [`docs/ANIMATION.md`](./ANIMATION.md).
- Provide client-side UX validation (React Hook Form + Zod) on the Contact form and Demo prompt input.
- Maintain clearly labeled simulated MVP behavior for the Demo (`SIMULATED MVP DEMO`) and illustrative pricing (`ILLUSTRATIVE MVP PRICING`); Contact submissions use the integrated backend API.
- Consume only approved API contracts from [`docs/API.md`](./API.md) once finalized, handling loading, success, and failure states cleanly without exposing secrets.

### Backend Responsibilities (`apps/backend`)
- Implement only explicitly approved server-side functionality in Node.js, Express.js, and TypeScript (`apps/backend/AGENTS.md`):
  - Contact form submission is implemented to deliver inquiry email to the configured admin using Resend.
  - No Demo request or AI processing endpoint for the current simulated MVP.
  - No PostgreSQL persistence is required for the approved MVP.
- Enforce authoritative server-side input validation and configure CORS/security controls for approved endpoints; rate-limit public write endpoints where justified.
- Never expose stack traces, database errors, or internal secrets in API responses.

---

## 2. API Integration Requirements

- **Source of Truth:** [`docs/API.md`](./API.md) (Contact API contract implemented).
- **Base URL & Versioning:** Backend origin comes from `NEXT_PUBLIC_API_URL`; endpoint is versioned at `/api/v1/contact`. Production origin remains pending.
- **Endpoint Contract:** `POST /api/v1/contact`; success and error responses are documented in [`docs/API.md`](./API.md).
- **Frontend Integration Rule (`apps/frontend/AGENTS.md`):**
  - Keep API client logic separate from presentation components.
  - Do not invent endpoints or response fields ahead of backend approval.
  - The shared Contact form on Home and `/contact` calls the endpoint using `NEXT_PUBLIC_API_URL`; the Demo remains simulated.

---

## 3. Authentication Requirements

- **Initial MVP:** No authentication required (`docs/PRD.md` Section 10). Public marketing pages, simulated demo, and contact inquiry flow operate without user accounts.
- **Protected / Admin / Customer Endpoints (if introduced later):** `PENDING`
- **Token / Session / OAuth / RBAC Mechanism:** `PENDING` (Per `apps/backend/AGENTS.md` Section 9, do not implement JWT, sessions, or OAuth without an explicit approved requirement.)

---

## 4. Error Handling Expectations

### Backend Expectations (`apps/backend/AGENTS.md` Section 10)
- Return the documented JSON error envelope and status codes (`400`, `413`, `422`, `429`, `502`, `503`, `504`, `500`).
- Never return raw stack traces, SQL errors, or internal environment paths in production.
- Log only safe failure categories; do not log form values, provider messages, or secrets.

### Frontend Expectations (`apps/frontend/AGENTS.md` Sections 12–14)
- Display clear, understandable error messages without exposing internal backend details.
- Prevent duplicate form submissions while a request is in flight.
- Preserve user form input on failed submission so visitors can retry.
- Map server-side field validation errors (when contract is finalized) alongside inline client-side validation (`#FF897D`).

---

## 5. Environment Requirements

- **Security Rules (`AGENTS.md`, `apps/backend/AGENTS.md`):**
  - Never commit `.env` files or real credentials.
  - Provide `.env.example` files with placeholder values for both apps when backend integration is configured.
  - Never expose backend secrets via `NEXT_PUBLIC_*` frontend environment variables.
  - Validate backend environment variables; missing email settings must fail the submission safely.
- **Required Backend Environment Variables:** `PORT`, `NODE_ENV`, `FRONTEND_URL`, `RESEND_API_KEY`, `ADMIN_EMAIL`, and verified `EMAIL_FROM`. Missing email settings produce a safe 503 on Contact submission; no `DATABASE_URL` is used or required.
- **Required Frontend Environment Variables:** `NEXT_PUBLIC_API_URL` is the backend origin used by the Contact form; local placeholder is `http://localhost:3001`. It must contain no secrets. Production URL remains pending.
- **Production URLs & TLS/HTTPS Configuration:** `PENDING`

---

## 6. Backend Deliverables (Required Before Integration)

| Deliverable | Description | Status |
| :--- | :--- | :--- |
| **Database Specification (`docs/DATABASE.md`)** | Not required; no persistence requirement in the approved MVP | `NOT REQUIRED` |
| **API Contract (`docs/API.md`)** | Finalized path, method, schema, success response, and error envelope | `COMPLETE — STEP 04` |
| **Backend Scaffold (`apps/backend/`)** | Express app, routes, controllers, services, middleware, TypeScript config | `COMPLETE — STEP 03` |
| **Prisma Schema & Migrations (`apps/backend/prisma/`)** | Validated Prisma schema matching `docs/DATABASE.md` | `NOT REQUIRED` |
| **Environment Template (`apps/backend/.env.example`)** | Placeholders for backend, Resend, admin, and verified sender configuration | `COMPLETE — no secret values` |
| **Contact API & Email Tests** | Mocked provider tests for acceptance, failure, timeout, and missing configuration; API validation and abuse-control tests | `COMPLETE — no real email sent` |

---

## 7. Integration Status

| Feature / Capability | Current MVP Mode | Backend Integration Status | Notes |
| :--- | :--- | :--- | :--- |
| **Contact Form (`/` & `/contact`)** | Shared form submits to the backend API | `FRONTEND + BACKEND INTEGRATED — PRODUCTION CONFIG PENDING` | Resend acceptance returns 202; mailbox delivery is not guaranteed. |
| **AI Research Demo (`/` & `/demo`)** | Local predefined simulated responses (`SIMULATED MVP DEMO`) | `PENDING` | Real AI backend is out of scope for initial MVP (`docs/PRD.md` Section 10). |
| **Pricing Plans (`/` & `/pricing`)** | Illustrative static placeholders (`ILLUSTRATIVE MVP PRICING`) | `PENDING` | No real subscription billing or checkout in MVP (`docs/PRD.md`, `docs/USER-FLOWS.md`). |
| **Authentication / Accounts** | None (public website) | `PENDING` | Explicitly out of scope for initial MVP (`docs/PRD.md`, `apps/backend/AGENTS.md`). |
| **Production Environment & CORS** | Not configured | `PENDING` | Hosting, domain, and CORS rules undecided. |

---

## 8. Phase 6, Step 01 — Frontend Inspection and Planning Findings

The findings below record the original frontend inspection; the backend status has since advanced through Step 04.

This inspection does not authorize implementation. The only frontend routes are `/`, `/product`, `/solutions`, `/demo`, `/pricing`, `/about`, and `/contact`.

| Frontend functionality | Current behavior/data | Backend responsibility now |
| :--- | :--- | :--- |
| Global navigation, CTA links, responsive drawer | Next.js routes and local React state | None |
| Home/Product/Solutions/About content | Static content constants and page markup | None |
| Product Showcase tabs | Client-side tabs over hard-coded sample workspace/findings/report content | None |
| Demo on Home and `/demo` | Prompt text, local examples, simulated timer, keyword-to-canned-output selection, reset; no network request | None in current MVP |
| Contact on Home and `/contact` | React Hook Form + Zod; name, email, optional company, inquiry option, message; simulated confirmation and form reset; no network request | Backend `POST /api/v1/contact` is implemented; frontend remains simulated; no persistence |
| Pricing and comparison | Static illustrative plans, prices, limits, and table | None; no checkout/billing |
| Authentication | No login/account interface; explicitly out of initial MVP scope | None |

### 8.1 Data and Persistence Status

This is the Step 01 inspection snapshot. At that time, the frontend had no API client and Contact used simulated confirmation. Step 06 below records the approved integration. Product showcase, demo results, and pricing remain local/mock/static content. The approved Contact destination is admin email, with no database persistence. No Prisma schema or migration exists.

### 8.2 Implementation Boundary

This was the implementation boundary at the end of Step 05; Step 06 has since connected the Contact form. Keep Demo simulated unless real AI integration or demo-request capture is separately approved.

### 8.3 Decisions Resolved for Step 04

1. Resend was approved; `RESEND_API_KEY`, `ADMIN_EMAIL`, and verified `EMAIL_FROM` are configured locally.
2. The request/response contract and email template are implemented and documented.
3. The rate limit (5 per observed IP per 15 minutes) and JSON body limit (16 KiB) were approved and implemented.
4. Production frontend origin, TLS, and trusted-proxy deployment configuration remain pending.
5. Demo request capture and real AI remain out of scope.

---

## 9. Phase 6, Step 02 — Architecture & Database Design

### 9.1 MVP Persistence Decision

The approved MVP does not require database persistence. Contact submissions are delivered to the configured admin email through Resend. The Demo uses local canned samples. Therefore no database entities, relationships, or Prisma models are designed.

`docs/DATABASE.md` remains absent intentionally. Create it only after persistence is explicitly approved and the data/retention requirements are defined.

### 9.2 Proposed Backend Layout

The scaffolded modular-monolith structure is in [`docs/ARCHITECTURE.md`](./ARCHITECTURE.md) Section 11 and under `apps/backend/src/`. No `apps/backend/prisma/` directory, Prisma schema, or database integration exists. The Step 04 Contact API implementation is summarized in Architecture Section 12 and specified in [`docs/API.md`](./API.md) Section 7.

### 9.3 Security Design

- Validate requests with Zod; the schema mirrors current UI constraints, adds no field maximums, and limits JSON bodies to 16 KiB.
- Restrict CORS to approved origin(s); deployment origins remain pending.
- Helmet is configured for security headers; CSP/deployment review remains pending.
- Contact POST is limited to 5 requests per observed IP per 15-minute window. Trusted proxy configuration and distributed rate-limit storage remain deployment considerations.
- Use centralized safe error handling and avoid logging form bodies, secrets, or database credentials.
- Validate `RESEND_API_KEY`, `ADMIN_EMAIL`, and `EMAIL_FROM` when supplied. Missing email settings produce 503; no AI API key is required.
- If persistence is later approved, use Prisma's parameterized operations and avoid unsafe raw SQL.
- Require HTTPS in production; hosting and TLS termination remain pending.
- No authentication, billing, payment, admin, or AI endpoints are in the current approved scope.

### 9.4 Step 04 Completion and Deployment Notes

The provider, local configuration, verified sender, email template, API contracts, rate limit, and body-size limit are approved and implemented. No database or Prisma work is required. The frontend remains simulated. Production origin/TLS, trusted proxy hops, and live deployment monitoring must be configured before production use.

---

## 10. Phase 6, Step 05 — Backend Testing & Security Verification

### Passed

- 21 automated tests pass. Coverage includes valid and optional-company submissions; required/invalid fields; malformed, empty, and oversized JSON; validation preventing email calls; rate limiting; safe not-found/server/configuration errors; and mocked Resend acceptance, rejection, returned/thrown network errors, timeout, and missing-configuration behavior.
- Email tests verify the configured admin is the only recipient, configured sender and validated reply-to, subject, plain-text and HTML content, UTC timestamp, and HTML escaping. No real email was sent.
- Typecheck, production build, and server runtime smoke (safe 404 response and clean `SIGTERM` shutdown) passed.
- `npm audit` reports 0 vulnerabilities. No database or Prisma dependency exists in the backend dependency tree.
- Security source review covered Zod validation, CORS, Helmet, 16 KiB JSON limit, fixed-window rate limiting, environment validation, safe errors/logging, email header inputs, and secret handling.

### Failed

- No unresolved failures. Exploratory test expectations were corrected to observed behavior and the final suite passes.

### Not tested / deployment verification required

- Real Resend delivery, production credentials, verified sender behavior, inbox arrival, and downstream mail delivery were not tested.
- Production HTTPS/TLS, deployed CORS origin, trusted proxy configuration, distributed rate limiting, and monitoring/log retention require deployment verification.
- The rate limiter uses an in-memory fixed window and does not coordinate across instances. Its per-IP behavior depends on trusted proxy configuration; no proxy topology is approved.
- Local startup requires `FRONTEND_URL`; the earlier local smoke check found it missing. The final runtime smoke used a temporary environment override and did not read or modify the local `.env`.
- The Contact frontend remains simulated and unconnected; frontend integration remains a separate approved step.

The final rate-limit behavior is 5 requests per observed IP per fixed 15-minute window. A 429 includes draft-8 `RateLimit`/`RateLimit-Policy` headers and `Retry-After` seconds. No security certification or live production-readiness claim is made.

---

## 11. Phase 6, Step 06 — Frontend & Backend Integration

The shared `ContactForm` used by Home and `/contact` now POSTs the approved request fields to `NEXT_PUBLIC_API_URL` + `/api/v1/contact`. The public variable is only the backend origin; it contains no email provider key, admin recipient, or sender configuration. Resend credentials and email delivery remain exclusively on the backend.

The existing frontend Zod schema remains the client validation source. The UI shows an accessible loading status and disables submission controls while in flight. It shows success and resets the fields only after the backend's HTTP 202 success envelope/message matches the API contract. Documented `422` field errors are associated with their controls; provider/server and network failures show an error and retain form contents for retry. The Demo remains local and simulated.

### Local development configuration

1. Set `NEXT_PUBLIC_API_URL=http://localhost:3001` in `apps/frontend/.env.local` (or another local frontend env file); see [`apps/frontend/.env.example`](../apps/frontend/.env.example).
2. Set backend `FRONTEND_URL=http://localhost:3000` and the approved email settings in the backend's private `.env`.
3. Run the Express backend and Next.js frontend as separate processes. Restart Next.js after changing `NEXT_PUBLIC_API_URL`.
4. Ensure the browser's frontend origin exactly matches backend `FRONTEND_URL`. For deployment, configure the production backend URL, matching CORS origin, HTTPS/TLS, trusted proxy topology, and verified Resend sender/credentials.

### Step 06 verification status

- Frontend lint, typecheck, and production build passed.
- Browser checks with mocked API responses verified required-field validation, server-side field-error display, safe email failure messaging, network retry behavior, and preservation of values after failure. A browser-to-Express integration check used the real API route and Contact service with a delayed mocked email adapter; it verified request payload, CORS, loading/disabled state, one accepted submission on double-click, and form reset after HTTP 202. No real email was sent.
- Backend regression tests passed (21 tests). A full production-provider delivery was not tested.
- Production endpoint/CORS/TLS configuration and Resend delivery remain deployment verification items. The success banner indicates provider acceptance only, not final inbox delivery.
