# Backend AGENTS.md — AETHER

## 1. Backend Overview

The AETHER backend provides the necessary server-side functionality for the website.

Its responsibilities are limited to approved backend requirements, such as:

- Demo request handling
- Contact form submission
- Required data storage
- Other explicitly approved API functionality

Do not build unnecessary backend features.

---

## 2. Tech Stack

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Prisma ORM

Use the existing installed versions and project configuration.

Do not introduce additional backend technologies without approval.

---

## 3. Folder Structure

Follow the existing backend structure.

A simple organization may look like:

```text
apps/backend/
├── AGENTS.md
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── middleware/
│   ├── lib/
│   └── types/
├── prisma/
├── package.json
└── ...
```

This is an organizational reference, not permission to restructure the existing backend.

Do not create unnecessary folders or layers.

---

## 4. API Development Rules

- Implement only approved API requirements.
- Follow `docs/API.md`.
- Use clear and consistent endpoint naming.
- Return consistent JSON responses.
- Use appropriate HTTP status codes.
- Validate incoming requests.
- Do not invent endpoints or response fields.
- Keep the API simple and maintainable.

---

## 5. Routing & Controller Rules

- Keep route definitions organized.
- Use controllers for handling HTTP requests and responses.
- Keep business logic outside route definitions.
- Avoid unnecessary abstractions.
- Follow the existing project pattern.

---

## 6. Service Layer Rules

Use a service layer when business logic needs separation or reuse.

- Keep services focused.
- Avoid duplicated business logic.
- Do not create unnecessary service classes.
- Do not introduce complex architecture for simple operations.

---

## 7. Database Rules

- Use PostgreSQL with Prisma ORM.
- Follow `docs/DATABASE.md`.
- Inspect the existing Prisma schema before modifying it.
- Use appropriate database types and relations.
- Keep database operations organized.
- Use migrations according to the existing project workflow.
- Do not modify or delete existing data without permission.
- Do not invent database tables or fields.

If the database requirements are unclear, report the missing information before implementation.

---

## 8. Validation Rules

- Validate incoming request data.
- Use the existing validation library or project pattern.
- Reject invalid input with clear responses.
- Never trust client-side validation alone.
- Avoid unnecessary validation complexity.

---

## 9. Authentication & Authorization

Implement authentication or authorization only when explicitly required by approved documentation.

- Do not add authentication just because it is common in SaaS applications.
- Do not invent user roles or permissions.
- Do not introduce JWT, sessions, or OAuth without an approved requirement.
- Protect private endpoints when required.
- Never expose sensitive authentication data.

---

## 10. Error Handling

- Handle expected errors properly.
- Return appropriate HTTP status codes.
- Use a consistent error response format.
- Avoid exposing stack traces or internal server information in production.
- Log useful debugging information safely.
- Do not silently ignore errors.

---

## 11. Security Rules

- Store secrets in environment variables.
- Never commit `.env` files.
- Validate and sanitize untrusted input where appropriate.
- Use appropriate CORS configuration.
- Apply rate limiting to public endpoints when justified.
- Avoid SQL injection and unsafe database queries.
- Do not expose private environment configuration.

Do not add unnecessary security middleware without considering the actual application requirements.

---

## 12. Environment Variables

- Keep backend configuration in environment variables.
- Provide an `.env.example` with placeholder values when needed.
- Never place real credentials in source code.
- Validate required environment variables at startup where appropriate.
- Do not expose backend secrets to frontend environment variables.

---

## 13. Testing Rules

- Test newly implemented endpoints.
- Test valid and invalid request data.
- Test expected success and error responses.
- Run available TypeScript, lint, and test commands.
- Do not claim tests passed unless they were executed.
- Report any untested behavior.

---

## 14. Forbidden Actions

Backend Agents must NOT:

- Build unapproved backend features.
- Invent API requirements.
- Invent database tables or relationships.
- Add unnecessary authentication systems.
- Add unnecessary microservices or background workers.
- Overcomplicate the service architecture.
- Change the database schema without approval.
- Delete existing data without permission.
- Expose secrets or credentials.
- Modify frontend code unless explicitly requested.
- Change the approved technology stack without approval.

---

## 15. Backend Task Completion

Before completing a backend task:

- [ ] Relevant backend documentation was reviewed.
- [ ] Only approved requirements were implemented.
- [ ] Existing architecture was respected.
- [ ] API responses and status codes were checked.
- [ ] Request validation was tested.
- [ ] Database changes were reviewed.
- [ ] Security considerations were checked.
- [ ] TypeScript and relevant tests were executed.
- [ ] Changed files and remaining issues were reported.