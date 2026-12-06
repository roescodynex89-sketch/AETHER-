# AETHER — System Architecture

**Status:** Contact API implemented in Phase 6, Step 04; frontend integration and production deployment remain pending.
**Governing References:** [`AGENTS.md`](../AGENTS.md), [`apps/frontend/AGENTS.md`](../apps/frontend/AGENTS.md), [`apps/backend/AGENTS.md`](../apps/backend/AGENTS.md), [`docs/PRD.md`](./PRD.md), [`docs/REQUIREMENTS.md`](./REQUIREMENTS.md), [`docs/USER-FLOWS.md`](./USER-FLOWS.md), [`docs/DESIGN.md`](./DESIGN.md), [`docs/ANIMATION.md`](./ANIMATION.md)

---

## 1. System Overview & Monorepo Boundaries

AETHER is structured as a multi-application monorepo with strict separation between frontend presentation, backend services, and shared project specifications:

```text
AETHER/
├── AGENTS.md                   # Project-wide agent & architecture rules
├── apps/
│   ├── frontend/               # Next.js (App Router) marketing & simulated product UI
│   │   └── AGENTS.md
│   └── backend/                # Node.js / Express.js Contact API; no database persistence
│       └── AGENTS.md
└── docs/                       # Product, requirements, design, animation, and handoff docs
```

- **Initial MVP Scope (`docs/PRD.md`, `docs/REQUIREMENTS.md`):** Frontend-only interactive website across seven pages (`Home`, `Product`, `Solutions`, `Demo`, `Pricing`, `About`, `Contact`) with a clearly labeled simulated AI demo and simulated contact form behavior when no backend is configured.
- **Separation Rule:** Frontend code must never access the database directly, embed private backend credentials, or invent backend API contracts.

---

## 2. Frontend Architecture (`apps/frontend`)

### Approved Stack
- **Framework:** Next.js (App Router), React, TypeScript
- **Styling:** Tailwind CSS (configured strictly from [`docs/DESIGN.md`](./DESIGN.md))
- **Forms & Validation:** React Hook Form + Zod (`docs/REQUIREMENTS.md`)
- **Icons:** Lucide React (proposed in `docs/REQUIREMENTS.md`; Stitch HTML prototypes used Material Symbols Outlined — final icon mapping **PENDING APPROVAL**)
- **Animation & Smooth Scroll:** Motion (`framer-motion` / `motion`), Lenis (smooth inertia scrolling with native fallback), and GSAP + ScrollTrigger only if advanced timeline choreography is needed (`docs/ANIMATION.md`)
- **3D Engine:** One primary 3D engine (**Three.js / React Three Fiber** or **Spline** per `docs/ANIMATION.md` — exact selection **PENDING APPROVAL** from Frontend Planning Step 01)

### Routing & Rendering Architecture
- **Seven Approved Routes:** `/`, `/product`, `/solutions`, `/demo`, `/pricing`, `/about`, `/contact`.
- **Server-First Rendering:** Use React Server Components by default for layouts, static sections, and SEO metadata (`title`, description, Open Graph, `sitemap`, `robots`).
- **Client Boundaries (`'use client'`):** Isolated strictly to interactive and browser-dependent components (navigation active state & mobile drawer, Product Showcase tabs, Simulated Demo workspace, Contact form, 3D spatial canvas stage, and Lenis scroll provider).
- **Visual & Spatial Layering:**
  - `z-0`: Persistent fixed full-viewport spatial background (`#aether-3d-stage`, `pointer-events-none`).
  - `z-10`: Document `<main>` and `<footer>` alternating between Type A (Transparent) and Type B (Solid Dark `#10141D`) sections.
  - `z-40`: Sticky top navigation header (`h-16`, `backdrop-blur-md`).
  - `overflow-x: clip` on `html, body` so native CSS `position: sticky` split-screens (`lg:top-28`) operate without clipping bugs.
- **State Management:** Local React component state only (`apps/frontend/AGENTS.md`); no global state management library approved.
- **Frontend Scaffold & Package Selection:** **PENDING APPROVAL** (awaiting approval of Frontend Planning Step 01).

---

## 3. Backend Architecture (`apps/backend`)

### Approved Stack (`AGENTS.md`, `apps/backend/AGENTS.md`)
- **Runtime & Framework:** Node.js, Express.js, TypeScript
- **Intended Layered Structure (`apps/backend/AGENTS.md` Reference):**
  - `src/app.ts` / `src/server.ts` — Express application bootstrap and HTTP server startup
  - `src/routes/` — Endpoint definitions mapping directly to `docs/API.md`
  - `src/controllers/` — HTTP request/response handling and status codes
  - `src/services/` — Focused business logic separated from route definitions
  - `src/middleware/` — Validation, error handling, CORS, and rate limiting
  - `src/lib/` & `src/types/` — Shared utilities and TypeScript contracts

### Approved Scope & Pending Decisions
- **Status:** `POST /api/v1/contact` validates and emails inquiries to the configured admin using Resend. The MVP does not store submissions or expose Demo, authentication, billing, or AI endpoints.
- **Implemented:** Zod schema, API request/response contracts, 16 KiB JSON body cap, approved rate limit of 5 submissions per observed IP per 15 minutes, safe errors, and provider timeout handling.
- **Pending deployment items:** Production CORS origin, trusted proxy hops, distributed rate-limit storage if multiple instances are used, and logging/monitoring retention.

---

## 4. AI Integration Architecture

### Current Initial MVP
- **No Real AI Integration (`docs/PRD.md`, `docs/REQUIREMENTS.md`, `docs/USER-FLOWS.md`):**
  - Real AI model integration and real-time AI processing backends are explicitly out of scope for the initial MVP.
  - Both Home's Demo section and `/demo` execute locally using predefined/simulated sample responses and a simulated processing indicator, clearly badged as `SIMULATED MVP DEMO`.
  - The frontend must not claim to connect to a live AI model.

### Future Phase (**PENDING APPROVAL**)
- If real AI research functionality is separately approved in a future phase:
  - AI provider/model selection, server-side orchestration service in `apps/backend`, streaming vs. request-response contract, prompt/output safety controls, usage quotas, and secret key management are **PENDING APPROVAL**.
  - AI provider API keys must remain exclusively on the backend and never be exposed to the browser (`AGENTS.md`, `docs/REQUIREMENTS.md`).

---

## 5. Database Architecture

### Reserved Project Stack (Not Used by the Approved MVP)
- **Database:** PostgreSQL
- **ORM & Migrations:** Prisma ORM (`apps/backend/prisma/`)

### Persistence Status
- **Current MVP:** No database is required or accessed for the initial frontend-only prototype (`docs/REQUIREMENTS.md` Section 6).
- **Missing Specification:** `docs/DATABASE.md` does not currently exist in the repository; no tables, columns, indexes, or relations are invented here.
- **Pending Items (**PENDING APPROVAL**):**
  - No persistence requirement exists for the approved MVP; contact inquiries are intended for admin email delivery, not PostgreSQL storage.
  - Any future data storage would require separate approval and a database specification before Prisma design.

---

## 6. Data Flow

### 6.1 Initial MVP Data Flow (Frontend-Only)
1. **Page Delivery:** Visitor requests any of the seven routes (`/`, `/product`, `/solutions`, `/demo`, `/pricing`, `/about`, `/contact`) → Next.js App Router delivers semantic HTML, metadata, styling tokens, and client-hydrated interactive leaves.
2. **Simulated Demo Flow (`/` & `/demo`):**
   - Visitor selects an example prompt or enters a custom query → client validation checks for non-empty input → simulated processing progress indicator renders (`role="status"`) → deterministic predefined sample output (`Executive Summary`, `Key Insights`, `Report Preview`) renders without network calls.
3. **Contact Form Flow (`/` & `/contact`):**
   - Visitor completes `Name`, `Work email`, `Company`, `Inquiry type`, `Message` → React Hook Form + Zod validate fields client-side → if valid, UI displays an explicitly labeled simulated confirmation (`Inquiry received (simulated)`) without claiming server delivery (`docs/REQUIREMENTS.md` FR-08).

### 6.2 Contact Submission Flow — Implemented in Step 04

When integrated by the frontend, validated form data is sent over HTTPS to `POST /api/v1/contact`. Express limits JSON bodies to 16 KiB, applies the approved per-IP rate limit, and validates with Zod before the controller and service invoke Resend. The service sends one HTML and plain-text email to the configured admin recipient and returns success only after Resend confirms acceptance. No database persistence is used. Delivery beyond Resend acceptance is not guaranteed. The current frontend remains simulated and does not call the endpoint. Do not add a Demo endpoint; real AI or demo-request capture requires separate approval.

---

## 7. Authentication Architecture

### Current Initial MVP
- **No Authentication (`docs/PRD.md` Section 10):** A real authentication system and customer dashboard are explicitly out of scope for the initial MVP. All seven website pages and the simulated demo are publicly accessible.
- **Strict Constraint (`apps/backend/AGENTS.md` Section 9):** Agents must not introduce JWT, sessions, OAuth, user roles, or login flows unless an approved requirement explicitly specifies them.

### Future Phase (**PENDING APPROVAL**)
- Whether user accounts, admin portals, or authenticated API endpoints are introduced post-MVP—along with identity provider, session/token strategy, and RBAC rules—is **PENDING APPROVAL**.

---

## 8. Deployment Architecture

### Approved Non-Functional & Security Requirements (`docs/REQUIREMENTS.md`)
- **HTTPS:** Required in production for all client-server communication.
- **Configuration & Secrets:** Sensitive configuration stored in environment variables; `.env` files never committed; private backend configuration never exposed to frontend client bundles.
- **SEO & Performance:** Unique page metadata, `sitemap`, `robots`, canonical URLs (once production domain is known), minimized client JavaScript, optimized assets, and Core Web Vitals focus.

### Undecided Deployment Items (**PENDING APPROVAL**)
- Production hosting provider for `apps/frontend` (e.g., managed Next.js host vs. containerized deployment): **PENDING APPROVAL**.
- Production hosting provider for `apps/backend` and PostgreSQL database: **PENDING APPROVAL**.
- Production domain name and canonical URLs (`docs/REQUIREMENTS.md` Section 7): **PENDING APPROVAL**.
- Reverse proxy / API gateway routing (same-origin proxy vs. separate API subdomain with CORS): **PENDING APPROVAL**.
- CI/CD pipelines, preview environments, monitoring, and alerting: **PENDING APPROVAL**.

---

## 9. Backend Planning Findings — Phase 6, Step 01 (Historical)

This section preserves the Step 01 inspection and planning snapshot. Its initial "no backend implementation" findings are historical and are superseded by Step 04 below.

### 9.1 Current Repository State

- `apps/backend/` currently contains only `AGENTS.md`; there is no backend package manifest, application source, Prisma schema, or migration.
- The frontend exposes `/`, `/product`, `/solutions`, `/demo`, `/pricing`, `/about`, and `/contact`.
- The frontend currently makes no backend requests. Contact confirmation, Demo processing/results, Product Showcase tabs, and pricing are frontend-only behaviors or static content.
- The PRD places real AI integration, authentication, and a real customer dashboard out of the initial MVP scope. Step 04 implements the approved admin-email Contact flow without database persistence.

### 9.2 Proposed Modular-Monolith Structure

The following is a planning proposal consistent with the approved Express/TypeScript/Prisma stack and the route → controller → service → Prisma → PostgreSQL flow. Feature-specific files are conditional on that feature being approved.

```text
apps/backend/
├── AGENTS.md
├── package.json
├── tsconfig.json
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── routes/
│   │   └── index.ts
│   ├── controllers/        # HTTP request/response handling
│   ├── services/           # Approved business operations only
│   ├── validation/         # Zod request schemas
│   ├── middleware/         # Validation, not-found, and error handling
│   ├── lib/                # Prisma client and configuration
│   └── types/
├── prisma/
│   └── schema.prisma       # Only after database requirements are approved
└── tests/                  # Exact test layout/runner pending
```

`app.ts` would configure Express and middleware; `server.ts` would validate runtime configuration and start the HTTP listener. Routes would delegate to controllers, controllers would call focused services, and services would use Prisma. No microservices, background workers, repositories, or additional layers are justified by the current requirements.

### 9.3 Runtime, Validation, and Error Handling

- Keep the required Node.js, Express.js, TypeScript, PostgreSQL, Prisma ORM, and Zod stack.
- Parse and validate untrusted request bodies with Zod before controller/service processing. Reuse the frontend's known contact field names only as input evidence; the API contract and authoritative constraints remain pending.
- Use centralized not-found and error middleware. Return a consistent JSON shape and safe status/messages, but finalize the response envelope and status mapping in `docs/API.md` before implementation. Do not expose stack traces, SQL errors, or secrets in production.
- Validate required environment configuration at startup. Exact variable names, Node version, module/build strategy, and process/shutdown behavior remain pending.
- Do not add authentication or authorization to public marketing/contact flows. No private API, user account, role, or permission requirement is approved.

### 9.4 Database and Authentication

There are no approved persisted entities, database fields, relationships, indexes, or constraints. Contact submissions are to be delivered by email, not stored in PostgreSQL. The Contact form's current UI data (`name`, `email`, optional `company`, `inquiry`, `message`) is request input only, not a database schema. Do not persist Demo prompts/results without separate approval.

Authentication is not required for the initial MVP and must not be added without an explicit future requirement. Password hashing and token/session design are therefore not applicable at this stage.

### 9.5 Security, Logging, and Testing Plan

- Use Prisma's parameterized operations; do not construct SQL from request data or use unsafe raw queries.
- Configure CORS to the approved frontend origin(s); domains and deployment topology are unknown, so the allowlist is pending.
- Apply endpoint-appropriate rate limiting and spam protections if a public submission endpoint is approved; thresholds and mechanism are pending. Do not select or install middleware yet.
- Evaluate Helmet and any logger against the finalized deployment/runtime needs before adding dependencies. Avoid logging contact payloads or other unnecessary personal data.
- Enforce HTTPS in production as required. TLS termination and secure deployment configuration remain pending.
- After contracts are approved, test Zod validation, service behavior, endpoint success and failure responses, persistence, error sanitization, and rate-limit behavior where applicable. Test runner and HTTP-test tooling are pending; no tests can be run before a backend exists.

### 9.6 Dependency Planning

Required direct stack packages are Express, Zod, and the Prisma client/CLI, with TypeScript and the relevant Node/Express type definitions for development. Exact versions and package layout are not present in the repository. CORS, Helmet, rate-limiting, logging, environment-loading, and test packages are not approved; select only those needed after scope and deployment decisions are made. No dependency has been installed.

### 9.7 AI Integration

No live AI provider, model call, prompt-management system, or AI backend endpoint is approved. The `/demo` and Home demo are deliberately simulated with local sample prompts/results and keyword-based sample selection. Provider, prompts, input/output contracts, usage controls, and AI-specific dependencies are not applicable until separately approved.

---

## 10. Backend Architecture & Database Design — Phase 6, Step 02

**Status:** Historical architecture and database proposal. Sections 10.1–10.3 capture Step 02 decisions; implemented security and completion status are updated in Sections 10.4–10.5, with the Step 04 implementation in Section 12.

### 10.1 Proposed Folder Structure

This is the proposed modular-monolith layout. Feature-specific files and the Prisma folder are conditional; this document does not create these files.

```text
apps/backend/
├── AGENTS.md
├── package.json                  # Backend package metadata; versions pending
├── tsconfig.json                 # TypeScript configuration; options pending
├── .env.example                  # Placeholder keys only, after config is approved
├── src/
│   ├── app.ts                    # Configure Express; export app without listening
│   ├── server.ts                 # Validate config, start listener, handle shutdown
│   ├── config/
│   │   └── env.ts                # Parse and validate required environment values
│   ├── routes/
│   │   ├── index.ts              # Mount approved route modules
│   │   └── contact.routes.ts     # Conditional; only after endpoint approval
│   ├── controllers/
│   │   └── contact.controller.ts # Conditional HTTP boundary
│   ├── services/
│   │   └── contact.service.ts    # Conditional approved contact disposition
│   ├── validation/
│   │   └── contact.schema.ts     # Conditional Zod request schema
│   ├── middleware/
│   │   ├── validate-request.ts   # Conditional request validation adapter
│   │   ├── not-found.ts          # Consistent unknown-route handling
│   │   └── error-handler.ts      # Central safe error-to-HTTP mapping
│   ├── lib/
│   │   └── prisma.ts             # Only if persistence is approved
│   └── types/                    # Shared types only where genuinely needed
├── prisma/
│   └── schema.prisma             # Only after database requirements approval
└── tests/
    ├── unit/                     # Schemas and service behavior
    └── integration/              # Approved HTTP and persistence flows
```

### 10.2 Component Responsibilities

| Component | Responsibility |
|---|---|
| `app.ts` | Create/configure Express, register approved security and parsing middleware, mount routes, then not-found and error handlers. It must not open the listener. |
| `server.ts` | Validate required runtime configuration before listening; own server startup and graceful shutdown. |
| Routes | Declare method/path and middleware chain only for approved contracts; no business or database logic. |
| Controllers | Adapt HTTP input to service calls and translate service outcomes into the approved HTTP contract. |
| Services | Implement only approved business operations. Use Prisma only if persistence is separately approved. |
| Validation | Define Zod request schemas and a small adapter to reject invalid input before controllers. Request size and string-length limits need approval. |
| Middleware | Apply configured CORS/security headers, endpoint-specific rate limits if approved, request validation, not-found handling, and centralized errors. |
| Prisma client | If needed, create one shared client module and keep database access behind services. No client/schema is justified for the current MVP. |
| Configuration | Parse required environment variables once at startup, fail clearly on invalid/missing required values, and never expose secrets to frontend configuration. |
| Error handling | Map known validation/operational errors to safe JSON and status codes; log diagnostic context server-side without returning internals. Exact error envelope is pending. |
| Logging | Prefer minimal structured output to standard output/error until hosting needs are known; never log contact body contents, secrets, or database credentials. Format/retention remain pending. |
| Tests | Separate unit tests for Zod/service behavior from integration tests for approved HTTP and persistence paths. Test runner and tooling are pending. |

### 10.3 Persistent Data Decision

**The approved initial MVP does not require persistent data.** The PRD says the initial scope is a frontend-only prototype; the contact form is an interface with simulated confirmation, and the Demo uses local samples. Requirements allow a backend for real contact submissions but do not require persistence or name a delivery destination.

Therefore:

- No entity, field mapping, relation, constraint, index, timestamp, or ER diagram is approved.
- No `docs/DATABASE.md`, Prisma schema, or migration is created in this step.
- If submission persistence is later approved, first decide exactly which fields are stored, the database types and constraints, retention/deletion policy, and whether any relationship exists. Only then design the Prisma model.
- Do not persist Demo prompts/results without a separately approved requirement.

### 10.4 Security Design

- Validate the Contact body with Zod; client validation is not authoritative. The existing frontend field rules are preserved without adding field-length limits. The JSON body limit is 16 KiB.
- Configure CORS to exact approved frontend origins. Origin values and same-origin versus cross-origin deployment are pending.
- Helmet is configured for HTTP security headers; production CSP policy remains a deployment review item.
- Contact POST requests are limited to 5 per observed client IP per 15-minute window using the in-memory limiter. Configure only trusted proxy hops if deployed behind a proxy; production topology and distributed rate-limit storage remain pending. Do not rate-limit the local simulated Demo.
- JSON request bodies are capped at 16 KiB; oversized bodies receive HTTP 413.
- Centralize errors; never expose stack traces, SQL/Prisma details, environment values, or internal paths.
- Keep logs free of form payloads and secrets. Define access/retention policy with deployment approval.
- Validate environment configuration at startup. `RESEND_API_KEY`, `ADMIN_EMAIL`, and verified `EMAIL_FROM` are required for delivery; if absent, Contact requests receive HTTP 503. No AI key is required.
- Use Prisma's parameterized operations if data persistence is approved; avoid unsafe raw SQL.
- Require HTTPS in production; TLS termination and hosting configuration are pending.
- Do not add authentication, billing, payment, admin, or AI systems.

### 10.5 Step 04 Completion Status

Resend, the verified sender, local email configuration, the 5-per-15-minute rate limit, and the 16 KiB body limit are approved. The API returns HTTP 202 only after provider acceptance. Production origin, TLS, trusted proxy configuration, and monitoring remain deployment decisions.

---

## 11. Backend Scaffold — Phase 6, Step 03 (Historical)

The initial Express/TypeScript scaffold followed the approved modular-monolith flow: Routes → Controllers → Services → Email Service. The exact files and responsibilities are present in `apps/backend/`; the `lib/app-error.ts` shared error type supported consistent 501 and validation responses at the end of Step 03.

- Express app configuration is separate from listener startup.
- Zod validates current frontend field rules without adding length limits.
- At the end of Step 03, `POST /api/v1/contact` deliberately returned 501 because the email provider was not configured; this behavior was replaced in Step 04.
- CORS uses the configured frontend URL; Helmet and centralized not-found/error handling are registered.
- The email interface was provider-independent; Step 04 now implements Resend delivery.
- No PostgreSQL, Prisma, authentication, or AI endpoint is configured.
- The `.env.example` contains placeholders for backend and approved email configuration.

The Step 03 details above are historical; Step 04 replaces the unconfigured email service with the Resend integration described below.

---

## 12. Contact API & Email Integration — Phase 6, Step 04

- `POST /api/v1/contact` follows Routes → Controller → Contact Service → Resend Email Service.
- Zod uses the existing frontend rules: trimmed non-empty `name` and `message`, valid trimmed `email`, optional trimmed `company`, and the four approved inquiry values.
- A successful provider acceptance returns HTTP 202. Provider rejection/network failure returns 502, missing configuration returns 503, and a 10-second provider timeout returns 504. Safe errors do not include provider internals.
- The email includes name, submitter email, optional company, inquiry label, message, and UTC submission timestamp in both HTML and text. Dynamic HTML values are escaped; recipient and sender are environment-configured, and `replyTo` uses the validated submitter email.
- Resend is the approved provider. Required variables are `RESEND_API_KEY`, `ADMIN_EMAIL`, and verified `EMAIL_FROM`; real values are kept out of source control.
- Contact POST has an approved limit of 5 requests per observed client IP per 15 minutes. JSON bodies are capped at 16 KiB. No field max lengths are added.
- No PostgreSQL, Prisma, authentication, AI endpoint, or frontend integration was added.

---

## 13. Backend Testing & Security Verification — Phase 6, Step 05

### Passed

- The backend test suite passes: 21 tests, including HTTP validation and email-provider behavior. Invalid requests, malformed/oversized JSON, and rate-limited requests do not invoke email delivery.
- TypeScript typecheck and production build pass. A runtime smoke check returned the safe 404 response and the server exited cleanly after `SIGTERM`.
- `npm audit` reported zero vulnerabilities. The installed direct dependency tree contains no database client or Prisma package.
- Tests verify safe error envelopes, configured-origin CORS behavior, Helmet's `nosniff` header, email recipient/from/reply-to/subject/content, HTML escaping, provider acceptance/rejection/network/timeout, and missing email configuration.
- The in-memory fixed-window limiter allows five submissions per observed IP in 15 minutes; the sixth returns 429 with draft-8 rate headers and `Retry-After`.

### Not tested / deployment verification required

- No real Resend request or email was sent. Sender-domain verification, production credentials, inbox arrival, and downstream delivery require real-credential/deployment verification.
- Production HTTPS/TLS, deployed CORS origin, trusted proxy hops, multi-instance limits, monitoring/log retention, and shutdown with live in-flight requests require deployment verification.
- The rate limiter is process-local and in-memory, not distributed. Express trust-proxy is not enabled; deployment must configure only trusted proxy hops if client IPs must be distinguished behind a proxy.
- The earlier local startup check lacked the required `FRONTEND_URL`; the runtime smoke used a temporary process override. The local `.env` was not modified.
- The Contact frontend remains simulated and unconnected. No frontend or database code was changed.

No unresolved test failures remain. Two exploratory assertions were corrected to match observed behavior: CORS advertises only the configured origin (not the requesting untrusted origin), and `Retry-After` is present on a 429 response.
