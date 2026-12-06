# AGENTS.md — AETHER Project

## 1. Project Overview

AETHER is a premium AI Intelligence Platform website.

The website explains the product, presents its features and solutions, builds trust, and converts visitors into demo requests or potential customers.

### Main Pages

1. Home
2. Product
3. Solutions
4. Demo
5. Pricing
6. About
7. Contact

### Primary Goals

- Deliver a premium, modern SaaS experience.
- Maintain consistent UI across all pages.
- Follow the approved Google Stitch designs.
- Build a responsive and accessible website.
- Keep frontend and backend responsibilities separate.

---

## 2. Project Structure

Follow the existing repository structure.

Expected high-level organization:

```text
AETHER/
├── AGENTS.md
├── apps/
│   ├── frontend/
│   │   └── AGENTS.md
│   └── backend/
│       └── AGENTS.md
├── docs/
│   ├── PRD.md
│   ├── REQUIREMENTS.md
│   ├── USER-FLOWS.md
│   ├── DESIGN-BRIEF.md
│   ├── DESIGN.md
│   ├── ANIMATION.md
│   ├── ARCHITECTURE.md
│   ├── API.md
│   ├── DATABASE.md
│   └── BACKEND-HANDOFF.md
└── ...
```

This is the expected organization, not permission to restructure the repository.

Before creating or moving files, inspect the actual project structure.

---

## 3. Tech Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend
- Node.js
- Express.js
- TypeScript

### Database
- PostgreSQL
- Prisma ORM

### Development Tools
- Git and GitHub
- Google Stitch
- Stitch MCP
- Antigravity
- VS Code

Use additional libraries only when required by the approved design or implementation plan.

Do not introduce a new technology without explaining why it is needed.

---

## 4. Development Rules

- Read the relevant documentation before starting a task.
- Follow the existing project architecture.
- Keep code clean, reusable, and maintainable.
- Avoid unnecessary dependencies.
- Avoid duplicated components and business logic.
- Prefer simple solutions over unnecessary complexity.
- Do not modify unrelated files.
- Do not change approved requirements without permission.

---

## 5. Coding Standards

- Use TypeScript for application code.
- Use meaningful variable, function, and component names.
- Prefer small, focused functions and components.
- Use consistent formatting.
- Avoid unnecessary `any` types.
- Handle errors explicitly.
- Remove unused imports and code.
- Do not leave unfinished code without reporting it.

---

## 6. File Organization

- Keep files in their appropriate application directories.
- Keep reusable frontend components separate from page-specific components.
- Keep backend routes, controllers, and services organized according to the existing architecture.
- Keep shared documentation inside `docs/`.
- Do not create multiple files with overlapping responsibilities.

Follow the existing structure before introducing new folders.

---

## 7. Documentation Rules

Documentation is the project's source of truth.

Read the relevant documents before implementing a feature:

- `docs/PRD.md`
- `docs/REQUIREMENTS.md`
- `docs/USER-FLOWS.md`
- `docs/DESIGN-BRIEF.md`
- `docs/DESIGN.md`
- `docs/ANIMATION.md`
- `docs/ARCHITECTURE.md`
- `docs/API.md`
- `docs/DATABASE.md`
- `docs/BACKEND-HANDOFF.md`

Only read documents relevant to the current task, except when a task explicitly requires the complete project context.

If a required document is missing:

1. Report its exact path.
2. Explain why it is needed.
3. Do not invent its contents.
4. Do not silently continue with assumptions.

Update documentation when an approved implementation changes the documented behavior.

---

## 8. Git Rules

- Inspect `git status` before making changes.
- Do not overwrite unrelated user changes.
- Use meaningful branch names.
- Use clear commit messages.
- Do not commit secrets, credentials, or `.env` files.
- Do not force-push or rewrite Git history without permission.
- Do not commit unless requested.

---

## 9. Security Rules

- Never expose API keys, passwords, tokens, or secrets.
- Use environment variables for sensitive configuration.
- Never commit `.env` files.
- Validate untrusted input.
- Do not bypass authentication or authorization.
- Do not expose private backend configuration to the frontend.
- Follow secure coding practices appropriate to the current feature.

---

## 10. Testing Rules

- Test the affected functionality after implementation.
- Fix errors introduced by the current changes.
- Do not claim tests passed unless they were actually executed.
- Report tests that could not be executed.
- Check for TypeScript and build errors where applicable.

---

## 11. AI Agent Instructions

Before starting any task:

1. Read this root `AGENTS.md`.
2. Read the relevant application-level `AGENTS.md`.
3. Read the relevant project documentation.
4. Inspect existing code and folder structure.
5. Understand the current implementation.
6. Prepare a plan before significant changes.

For frontend work, follow `apps/frontend/AGENTS.md`.

For backend work, follow `apps/backend/AGENTS.md`.

If instructions conflict, stop and report the conflict instead of silently choosing one.

---

## 12. Task Execution Rules

Follow an approval-based workflow:

1. Understand the requested task.
2. Inspect relevant files and documentation.
3. Identify missing information.
4. Prepare an implementation plan.
5. Present the plan when approval is required.
6. Implement only the approved scope.
7. Test the changes.
8. Report completed work and remaining issues.

Do not move to another feature before the current feature is completed and reviewed when approval is required.

---

## 13. Forbidden Actions

AI Agents must NOT:

- Invent product requirements.
- Redesign approved Stitch screens without permission.
- Change the approved technology stack without approval.
- Modify unrelated application features.
- Install unnecessary dependencies.
- Delete or overwrite existing files without permission.
- Invent API contracts or database schemas.
- Hardcode secrets.
- Claim untested functionality works.
- Skip required documentation.
- Implement unapproved features.
- Make large architectural changes without approval.

---

## 14. Completion Checklist

Before reporting a task as complete, verify:

- [ ] Required documentation was reviewed.
- [ ] Existing architecture was respected.
- [ ] Only approved files were changed.
- [ ] No unrelated changes were introduced.
- [ ] TypeScript errors were checked.
- [ ] Relevant tests were executed.
- [ ] Security considerations were followed.
- [ ] Documentation was updated if necessary.
- [ ] Remaining limitations were reported.

Always provide a clear summary of changed files, completed work, tests, and pending issues.