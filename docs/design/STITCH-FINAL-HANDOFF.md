# AETHER — Final Design Handoff

**Status:** Approved Visual Direction & Design Complete (Pre-Production)  
**Target Stack:** Next.js, TypeScript, Tailwind CSS, Motion, Three.js / React Three Fiber, Lenis

---

## 1. Seven Approved Page Designs

All seven pages share the AETHER Design System, consistent header navigation, and consistent footer shell, and have been verified across desktop (`1280px`) and mobile (`390px`) viewports with zero layout, contrast, or token errors.

| Page | Canvas Title | Primary Purpose |
| :--- | :--- | :--- |
| **Home** | AETHER — Home | Full 14-section flagship experience: Hero, Brand Vision, Interactive Product Showcase, 6 Capabilities, Sticky Solutions & Benefits, 3-Step Workflow, Simulated Demo, Illustrative Pricing, About, Contact, Final CTA, Footer. |
| **Product** | AETHER — Product | Deep dive into AETHER Intelligence: Product Hero, Grounded Evidence Overview, 5 Core Research Engines, and Conversion CTA. |
| **Solutions** | AETHER — Solutions | Sticky editorial split-screen mapping challenge/solution workflows for AI Startups, Research Teams, Businesses, Automation Agencies, and Technology Organizations. |
| **Demo** | AETHER — Demo | Dedicated simulated AI research workspace with prompt textarea, clickable example prompts, simulated processing state, structured output, and reset. |
| **Pricing** | AETHER — Pricing | Three-tier illustrative pricing (Starter `$29/mo`, Professional `$79/mo` Recommended, Enterprise `Custom`) plus capability comparison table. |
| **About** | AETHER — About | Company story, Mission, Vision, and Technology Principles without fabricated statistics or testimonials. |
| **Contact** | AETHER — Contact | Spacious inquiry form (`Name`, `Work email`, `Company`, `Inquiry type`, `Message`) with inline validation, simulated submission confirmation, and placeholder business contact info. |

### Navigation & Footer Parity
- **Primary Navigation:** `Product`, `Solutions`, `Demo`, `Pricing`, `About`, `Contact`, plus `Get Started` primary CTA.
- **Cross-Page Linking:** Home uses anchor links (`#product`, `#solutions`, `#demo`, `#pricing`, `#about`, `#contact`) within the single-page prototype; all six sibling pages link directly across the seven-page set with active `aria-current="page"` state.
- **Mobile Drawer:** Collapses cleanly under `md:` (`768px`) with accessible `aria-expanded` toggle.

---

## 2. Approved Design System & Design Tokens

- **Colors:**
  - `background` / `surface`: `#080A10` (`on-surface`: `#F5F7FA`)
  - `surface-secondary`: `#10141D`
  - `surface-card`: `#151B27`
  - `on-surface-muted`: `#9AA5B5`
  - `primary`: `#8B9DFF` (`on-primary`: `#080A10`, `primary-tint`: `#141A33`)
  - `secondary`: `#63E6D2` (`on-secondary`: `#080A10`, `secondary-tint`: `#0B2421`)
  - `border-subtle`: `#252D3B`
  - `success`: `#35C99A` | `error`: `#FF897D`
- **Typography:**
  - Headings: `Space Grotesk` (`display-xl`, `display-lg`, `headline-lg`, `headline-md`, `headline-sm`, `title-lg`)
  - Body: `Inter` (`body-lg`, `body-md`, `body-sm`, `label-lg`)
  - Technical Labels: `Geist Mono` (`label-mono`, `label-sm`)
  - Responsive `-mobile` counterparts (`<= 32px`) applied for all display/headline levels above `32px`.
- **Shapes & Spacing:**
  - Radii: `4px` (`sm`), `8px` (`DEFAULT`), `12px` (`md`), `16px` (`lg`), `24px` (`xl`), `9999px` (`full`).
  - Grid: 12-column fixed-max-width (`1280px`) on desktop, single-column stack on mobile (`390px`).

---

## 3. Component & Interaction Inventory

### Canonical Component Kit (`components/*.html`)
1. **Button (`button.html`):** `button-primary`, `button-secondary`, `button-icon`, `button-with-icon` (consistent `40px` height across primary/secondary row pairs).
2. **Typography (`typography.html`):** `typography-display`, `typography-body`, `typography-label`.
3. **Card (`card.html`):** `card-elevated`, `card-action`, `card-interactive`.
4. **Badge (`badge.html`):** `badge-status`, `badge-numeric`, `badge-dot`.

### Interactive Prototype States
- **Product Showcase Tabs (Home):** Switches between `Research Workspace`, `Structured Insights`, and `Report Preview`.
- **Simulated AI Demo (Home & Demo):**
  - Example prompt selection populates the prompt textarea.
  - `Generate Insights` triggers a simulated multi-step processing bar and updates structured output.
  - `Reset` restores the default query and output state.
  - Explicitly badged as `SIMULATED MVP DEMO`.
- **Contact Form (Home & Contact):** Client-side validation for required `Name`, valid `Work email`, and `Message` with inline error feedback and simulated submission banner.

---

## 4. Animation & Motion Specifications

- **Persistent Spatial Background:** Fixed full-viewport canvas (`#aether-3d-stage`, `data-aether-motion="3d-camera-scroll"`) behind scrolling content.
- **Section Polarity Alternation:**
  - **Type A (Transparent):** Hero, Vision, Solutions, How It Works, Pricing, Contact, Final CTA — reveal the persistent spatial background.
  - **Type B (Solid Dark `#10141D`):** Product Showcase, Capabilities, Benefits, Demo, About, Footer — cleanly occlude the background for dense reading and UI focus.
- **Sticky Editorial Split-Screens:** Left column uses native `lg:sticky lg:top-28` (`112px` offset); ancestors use `overflow-x: clip` (never `overflow: hidden`) so sticky positioning releases naturally on desktop and collapses to vertical flow on mobile.
- **Timing & Accessibility:** `200ms–300ms` transitions with `cubic-bezier(0.22, 1, 0.36, 1)` easing; `prefers-reduced-motion: reduce` disables continuous rotation and settles the spatial composition into a static frame.

---

## 5. Required Image & Asset Inventory

- **Brand Logo Mark:** Custom geometric orbital SVG (`24x24` header, `22x22` footer) — implemented inline, ready for React component extraction.
- **Knowledge Graph Visualization:** Custom vector topology SVG (`640x160` viewBox) in the Product Showcase — implemented inline.
- **Iconography:** Google `Material Symbols Outlined` (`neurology`, `manage_search`, `analytics`, `description`, `lightbulb`, `account_tree`, `bolt`, `hub`, `verified`, `layers`, `check_circle`, `sync`, `arrow_forward`, `south`, `menu`, `check`).
- **Fonts:** Google Fonts (`Space Grotesk`, `Inter`, `Geist Mono`).
- **Raster Images:** None required; the visual direction relies on the 3D spatial ecosystem and vector product UI.

---

## 6. Placeholder Content & Deferred Production Requirements

### Placeholder Content (Clearly Labeled in UI)
- **Demo Responses:** Predefined simulated outputs (`SIMULATED MVP DEMO`).
- **Pricing Tiers & Limits:** `$29/mo`, `$79/mo`, `Custom`, and monthly brief limits (`50`, `250`) are illustrative placeholders (`ILLUSTRATIVE MVP PRICING`).
- **Contact Details:** `contact@aether-intelligence.example` and `San Francisco, CA — Research & Product` (`PLACEHOLDER`).

### Deferred Production Implementation Notes
1. **3D Spatial Engine:** Replace the current 2D canvas projection prototype (`#aether-3d-canvas`) with a real **Three.js / React Three Fiber** scene featuring metallic orbital rings, frosted-glass discs, connected data nodes, and scroll-linked camera interpolation (`useScroll` / `useTransform`).
2. **Smooth Inertia Scrolling:** Integrate **Lenis** in the Next.js root layout while preserving native CSS `position: sticky` behavior and `prefers-reduced-motion` fallback.
3. **Demo Backend Integration:** Connect the Demo workspace input and `Generate Insights` action to real AI research orchestration endpoints when approved.
4. **Contact Form Backend:** Connect `#aether-contact-form` submission to a production API route / CRM webhook with server-side validation and rate limiting.
