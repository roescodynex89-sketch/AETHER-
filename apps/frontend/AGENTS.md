# Frontend AGENTS.md — AETHER

## 1. Frontend Overview

The AETHER frontend is a premium, responsive AI SaaS website.

Its responsibility is to present the AETHER product, explain its features, communicate value, and provide a smooth user experience across all seven pages.

### Main Pages

1. Home
2. Product
3. Solutions
4. Demo
5. Pricing
6. About
7. Contact

The frontend must follow the approved Google Stitch designs.

---

## 2. Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

Use the existing installed versions and project configuration.

Do not upgrade dependencies or change the framework without approval.

---

## 3. Folder Structure

Follow the existing Next.js project structure.

A possible organization:

```text
apps/frontend/
├── AGENTS.md
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── product/
│   │   ├── solutions/
│   │   ├── demo/
│   │   ├── pricing/
│   │   ├── about/
│   │   └── contact/
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── ui/
│   │   └── animations/
│   ├── hooks/
│   ├── lib/
│   ├── types/
│   └── styles/
└── ...
```

This is a suggested organization, not a requirement to restructure existing files.

Inspect the actual project before creating folders or moving code.

---

## 4. Component Rules

- Build reusable React components.
- Keep components focused on one responsibility.
- Separate shared components from page-specific components.
- Avoid unnecessarily large page components.
- Use clear component and file names.
- Prefer composition over duplicated markup.
- Keep UI logic understandable and maintainable.
- Do not create abstractions without a real need.

Shared components may include:

- Navbar
- Footer
- Buttons
- Cards
- Section headings
- Form elements
- Reusable animation components

Reuse components where the approved design supports it.

---

## 5. Page & Routing Rules

- Use Next.js App Router.
- Follow the existing route conventions.
- Keep each main page in its appropriate route directory.
- Use shared layouts for common navigation and footer.
- Use Next.js navigation tools where appropriate.
- Avoid unnecessary client components.
- Use Server Components by default.
- Add `"use client"` only when client-side interactivity is required.

Do not change approved page names or URLs without permission.

---

## 6. UI Development Rules

Google Stitch is the approved visual reference.

Before implementing a page:

1. Inspect the corresponding approved Stitch screen.
2. Check its desktop and mobile versions.
3. Review its layout and component structure.
4. Review the relevant design tokens.
5. Check its interactions and animations.

Match the approved design as closely as possible.

Do not replace the approved design with a generic SaaS template.

Do not invent new sections, features, or interactions.

---

## 7. Design System Rules

`docs/DESIGN.md` is the source of truth for the approved visual design system.

Follow its documented:

- Colors
- Typography
- Font sizes
- Font weights
- Spacing
- Layout
- Container widths
- Border radius
- Shadows
- Buttons
- Cards
- Forms
- Responsive breakpoints

If a value is not specified:

- Check the approved Stitch screens.
- Check related design documentation.
- If still unclear, report it.
- Do not invent a design token and present it as approved.

Keep shared visual styles consistent across all pages.

---

## 8. Styling Rules

- Use Tailwind CSS according to the existing configuration.
- Reuse design tokens and CSS variables.
- Avoid duplicated styling.
- Avoid unnecessary inline styles.
- Keep responsive styles organized.
- Avoid arbitrary values when an approved token exists.
- Do not introduce another CSS framework without approval.

Do not modify the global design system for a single page without considering the impact on other pages.

---

## 9. Animation Rules

Follow `docs/ANIMATION.md` and the approved Stitch animation references.

Possible tools, subject to the approved implementation plan:

- Motion
- GSAP and ScrollTrigger
- Lenis
- React Bits
- Magic UI
- Three.js / React Three Fiber

Rules:

- Do not install every animation library by default.
- Select libraries based on actual design requirements.
- Keep animations smooth and purposeful.
- Avoid excessive motion.
- Respect `prefers-reduced-motion`.
- Avoid animation that harms readability or usability.
- Optimize animation performance.
- Keep mobile performance in mind.

If the approved design requires actual 3D, do not replace it with a fake effect without approval.

---

## 10. State Management

- Use React state for local UI interactions.
- Keep state close to the component that needs it.
- Avoid unnecessary global state.
- Use shared state only when multiple components genuinely need it.
- Follow the existing state-management approach.
- Do not introduce a new state library without approval.

---

## 11. API Integration

The frontend communicates with the backend through approved API contracts.

Before integration:

- Read `docs/API.md`.
- Read relevant backend documentation.
- Confirm the API endpoint and response structure.
- Use the existing API client or established project pattern.

Rules:

- Do not invent API endpoints.
- Do not access the database directly from the browser.
- Do not expose backend secrets.
- Keep API logic separate from presentation components.
- Handle API loading, success, and failure states.
- Use mock data only when explicitly permitted.

---

## 12. Form Handling

- Use the existing form-handling approach.
- Validate user input.
- Display clear validation messages.
- Prevent duplicate submissions.
- Show submission progress.
- Handle successful and failed submissions.
- Follow the approved API contract.

Do not invent form fields or submission behavior.

---

## 13. Error Handling

- Handle API errors gracefully.
- Show understandable error messages.
- Avoid exposing internal server details.
- Handle missing or invalid data.
- Provide appropriate fallback UI.
- Do not silently ignore errors.

---

## 14. Loading & Empty States

Implement appropriate states where required:

- Loading indicators
- Skeleton states
- Empty states
- Error states
- Success feedback

Keep these states consistent with the approved design system.

Do not add unnecessary loading animations.

---

## 15. Responsive Design

Support:

- Mobile
- Tablet
- Desktop

Follow the approved Stitch responsive screens and `docs/DESIGN.md`.

Check:

- Navigation behavior
- Section layouts
- Typography
- Spacing
- Images and media
- Cards and grids
- Forms
- Animation behavior

Do not assume that a desktop layout will work automatically on mobile.

---

## 16. Accessibility

- Use semantic HTML.
- Support keyboard navigation.
- Provide accessible labels.
- Add meaningful alternative text to images.
- Maintain sufficient color contrast.
- Use appropriate ARIA attributes when necessary.
- Respect reduced-motion preferences.
- Ensure interactive elements have clear focus states.

---

## 17. Testing Rules

- Check affected pages after implementation.
- Test responsive layouts.
- Check navigation and interactions.
- Check forms and validation.
- Check TypeScript errors.
- Run the available lint, build, and test commands where applicable.
- Report any test that could not be executed.

Do not claim visual accuracy without comparing against the approved Stitch references.

---

## 18. Forbidden Actions

Frontend Agents must NOT:

- Redesign approved Stitch screens without permission.
- Change the approved design system without approval.
- Invent product features or page sections.
- Invent backend API endpoints.
- Access PostgreSQL directly from frontend code.
- Expose API keys or secrets.
- Install unnecessary UI or animation libraries.
- Add unnecessary global state.
- Ignore mobile responsiveness.
- Ignore accessibility.
- Replace required 3D experiences with fake effects without approval.
- Modify backend code unless explicitly requested.

---

## 19. Frontend Task Completion

Before completing a frontend task:

- [ ] Approved Stitch screen was reviewed.
- [ ] Relevant documentation was reviewed.
- [ ] Design system was followed.
- [ ] Components are reusable where appropriate.
- [ ] Responsive behavior was checked.
- [ ] Animations follow the approved specification.
- [ ] API integration follows the approved contract.
- [ ] Errors and loading states were considered.
- [ ] TypeScript and relevant tests were checked.
- [ ] Changed files and remaining issues were reported.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
