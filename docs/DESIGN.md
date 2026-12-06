# AETHER — Approved Visual Design System (`DESIGN.md`)

**Project:** AETHER (`AETHER Intelligence Web Experience`)  
**Stitch Project ID:** `projects/9899217026454975116`  
**Stitch Design System:** `AETHER — Design System` (`assets/canvas_node_node_3701504621440050742`, Version `1`)  
**Status:** Approved Final Visual Design System (Source of Truth)  
**Motion Reference:** See [`docs/ANIMATION.md`](./ANIMATION.md) for animation choreography, 3D scene behavior, and scroll implementation details.  
**Stitch Handoff Reference:** [`docs/design/STITCH-FINAL-HANDOFF.md`](./design/STITCH-FINAL-HANDOFF.md)

> **Token Integrity Note:** Every color, typographic scale, spacing token, radius, surface rule, and page layout below is extracted directly from the approved Stitch Design System (`AETHER — Spatial Intelligence Design System`) and the seven approved Stitch screens (`AETHER — Home`, `AETHER — Product`, `AETHER — Solutions`, `AETHER — Demo`, `AETHER — Pricing`, `AETHER — About`, `AETHER — Contact`). Values not defined in the approved Stitch assets are explicitly marked **`NOT SPECIFIED`**.

---

## 1. Design Overview

AETHER is a dark-mode spatial AI research and intelligence brand experience designed for **AETHER Intelligence**. Its visual language balances **editorial minimalism** with **spatial depth**:

- **Atmosphere:** Intelligent, futuristic, minimal, sophisticated, calm, and trustworthy.
- **Spatial Canvas Layering:** A deep obsidian-navy canvas (`#080A10`) hosts a persistent full-viewport 3D orbital intelligence environment (`#aether-3d-stage`, `z-0`), while scrolling HTML content sits above (`z-10`) and alternates between **Type A (Transparent / Spatial)** sections that reveal the background and **Type B (Solid Dark `#10141D`)** sections that occlude it for dense reading and UI focus.
- **Depth Strategy:** Surfaces rely on **tonal layering** (`#080A10` → `#10141D` → `#151B27`) and **crisp `1px` hairline structural borders** (`#252D3B`) rather than drop shadows or heavy decorative gradients. Frosted-glass translucency (`backdrop-blur-sm` / `backdrop-blur-md`) is used selectively on floating navigation, hero pills, and overlay cards.
- **Light Mode:** `NOT SPECIFIED` (Dark-only system; Stitch `surface.light` maps identically to `#080A10` / `#F5F7FA`, and all seven screens lock `<html class="dark">`).

---

## 2. Brand Identity

- **Brand Name:** AETHER
- **Flagship Product Name:** AETHER Intelligence
- **Category:** Premium AI Research & Intelligence Platform
- **Personality Traits:** Intelligent, Futuristic, Minimal, Sophisticated, Confident, Innovative, Premium, Trustworthy.
- **Voice & Editorial Tone:**
  - Precise, authoritative, calm, and clear.
  - Avoids hype, buzzwords (*"reimagine"*, *"seamlessly"*, *"revolutionize"*), fake customer logos, fabricated metrics, or unverified testimonials.
  - **Capitalization:** Sentence case for body copy and descriptions; Title Case for navigation links and section headings; uppercase `Geist Mono` for technical eyebrows, section indices (`01 // THE VISION`), and telemetry/status badges.
  - **Core Capability Terminology:** *AI Research*, *Intelligent Search*, *Data Analysis*, *Report Generation*, *AI Insights*, *Workflow Intelligence*.
  - **Action Label Style:** Verb-noun phrases (`Explore AETHER`, `Experience Demo`, `Get Started`, `View Pricing`, `Contact Sales`, `Generate Insights`, `Send Inquiry`).
- **Brand Mark (Logo):**
  - Inline geometric orbital SVG (`viewBox="0 0 24 24"`, `fill="none"`):
    - Outer circle: `cx="12" cy="12" r="9.5"`, stroke `#8B9DFF` (`currentColor` via `text-primary`), `stroke-width="1.25"`, `stroke-opacity="0.45"`.
    - Tilted orbital ellipse: `cx="12" cy="12" rx="9.5" ry="4"`, `transform="rotate(-28 12 12)"`, stroke `#63E6D2`, `stroke-width="1.25"`.
    - Core node: `cx="12" cy="12" r="2.25"`, fill `#F5F7FA`.
  - Paired horizontally (`gap-3` / `12px`) with the `AETHER` wordmark in `title-lg` (`Space Grotesk`, `18px`, weight `500`, `#F5F7FA`).
  - Logo dimensions: `24×24px` in the header; `22×22px` in the footer.

---

## 3. Color Palette

All 14 HEX color tokens below are verified directly in the Stitch Design System and all seven screen configurations.

| Token | Descriptive Name | HEX Value | Foreground / Contrast Pair | Functional Role |
| :--- | :--- | :--- | :--- | :--- |
| `background` | Obsidian Navy | `#080A10` | `on-background`: `#F5F7FA` | Root page background behind the persistent spatial stage. |
| `surface` | Obsidian Navy | `#080A10` | `on-surface`: `#F5F7FA` | Primary surface token; Type A transparent section ground; sticky header fill (`#080A10` at `80%` opacity); form input fill (`bg-surface`) on standalone pages; inner product mockup frame on Home. |
| `surface-secondary` | Deep Slate Navy | `#10141D` | `on-surface-secondary`: `#F5F7FA` | Type B opaque solid-dark section background (`bg-surface-secondary`) and global footer background; mobile nav drawer background. |
| `surface-card` | Elevated Charcoal Navy | `#151B27` | `on-surface-card`: `#F5F7FA` | Elevated container fill for cards, pricing tiers, form containers, secondary buttons, and sub-panels (also used at `40%`, `85%`, `90%`, `95%` opacity over transparent/blur layers). |
| `on-surface` / `on-background` / `on-surface-card` / `on-surface-secondary` | Cool Alabaster White | `#F5F7FA` | — | Primary headings, active navigation links, high-contrast body labels, and core SVG mark dot. |
| `on-surface-muted` | Cool Steel Slate | `#9AA5B5` | — | Supporting body paragraphs, muted metadata, inactive navigation links, footer links, and placeholder/caption text. |
| `primary` | Luminous Periwinkle Indigo | `#8B9DFF` | `on-primary`: `#080A10` | Primary CTA button fill, active workspace tab fill, primary focus outline (`outline-primary`), recommended tier border, primary section eyebrows, and primary graph/brand accents. |
| `primary-tint` | Deep Indigo Wash | `#141A33` | `on-primary-tint`: `#DEE1FF` | Secondary button hover background, active pipeline item background, numeric badge background, and primary knowledge graph node fill. |
| `on-primary-tint` | Soft Ice Indigo | `#DEE1FF` | — | Primary button hover background (`hover:bg-on-primary-tint`); text on `primary-tint` numeric badges. |
| `secondary` | Crisp Spatial Cyan | `#63E6D2` | `on-secondary`: `#080A10` | Status indicator dot, live synthesis/progress bar fill, secondary eyebrows, orbital SVG ellipse accent, and secondary card hover borders. |
| `secondary-tint` | Deep Teal Abyss | `#0B2421` | `on-secondary-tint`: `#B5FFF1` | Status badge background, simulated contact confirmation banner background, and secondary knowledge graph node fill. |
| `on-secondary-tint` | Pale Mint Cyan | `#B5FFF1` | — | Text color inside `secondary-tint` status badges and confirmation banners. |
| `border-subtle` | Muted Graphite Slate | `#252D3B` | — | Universal `1px` structural border for headers, footers, section dividers, cards, tables, buttons, and inputs. |
| `success` | Emerald Signal | `#35C99A` | `on-success`: `#080A10` | Completed pipeline step icons (`check_circle`) and online node dot (`badge-dot`). |
| `error` | Coral Alert | `#FF897D` | `on-error`: `#080A10` | Inline form validation error messages (`text-error`). |

### Translucent & RGBA Surface Treatments (Observed in Screens)
- **Header Bar:** `bg-surface/80` (`#080A10` at 80% opacity) with `backdrop-blur-md`.
- **Hero Platform Pill:** `bg-surface-card/85` (`#151B27` at 85% opacity) with `backdrop-blur-sm`.
- **Transparent-Section Cards / Secondary Buttons / CTA Panels:** `bg-surface-card/90` (`#151B27` at 90% opacity) with `backdrop-blur-sm` or `backdrop-blur-md`.
- **Recommended Pricing Card:** `bg-surface-card/95` (`#151B27` at 95% opacity) with `backdrop-blur-sm`.
- **Demo Input Column Tint:** `bg-surface-card/40` (`#151B27` at 40% opacity).
- **Home Showcase Left Rail Tint:** `bg-surface-secondary/50` (`#10141D` at 50% opacity).
- **Subtle Dividers / Active Ring Borders:** `border-border-subtle/70` (`#252D3B` at 70% opacity); `border-primary/50` (`#8B9DFF` at 50% opacity).
- **3D Spatial Canvas Prototype RGBA Values:** `rgba(20, 26, 51, 0.32)` and `rgba(8, 10, 16, 0)` (atmospheric radial gradient); `rgba(21, 27, 39, 0.36)` and `rgba(20, 26, 51, 0.32)` (disc fills); `rgba(139, 157, 255, 0.24)`–`0.30` and `rgba(99, 230, 210, 0.20)`–`0.25` (rings/disc strokes); `rgba(245, 247, 250, 0.16)` (inner ring); dynamic node connections `rgba(139, 157, 255, 0..0.16)`.
- **Warning / Info Color Tokens:** `NOT SPECIFIED`.

---

## 4. Typography System

AETHER uses a three-family technical-editorial typeface system loaded via Google Fonts:

| Role Token | Font Family | Fallback Stack | Loaded Weights | Functional Usage |
| :--- | :--- | :--- | :--- | :--- |
| `display` / `headline` / `title` | `"Space Grotesk"` | `sans-serif` | `400, 500, 600, 700` (Scale uses `500`) | Hero display titles, section headings, card titles, modal/panel headings, brand wordmark. |
| `body` | `"Inter"` | `sans-serif` | `400, 500, 600` (Scale uses `400`, `500`) | Paragraphs, descriptions, navigation links, button labels, form labels, inputs, and table cells. |
| `label` | `"Geist Mono"` | `sans-serif` (SVG fallback `monospace`) | `400, 500` | Uppercase section eyebrows (`01 // THE VISION`), status badges, step indices, telemetry readouts, table headers. |

### Typographic Character Rules
- **Display & Headlines:** Medium weight (`500`) with tight negative tracking (`-0.22px` to `-1.92px`) and `text-balance` wrapping on headings.
- **Body Copy:** Regular weight (`400`) with neutral tracking (`0px`), `text-pretty` wrapping, and `max-w-prose` line-length control on editorial blocks.
- **Technical Labels:** Uppercase `Geist Mono` with wide positive tracking (`0.88px`–`0.96px`), using `tabular-nums` for counters, telemetry (`CAM.SYNC // 0.00`), and pricing figures.
- **Antialiasing & Selection:** `antialiased` body rendering; text selection highlight uses `selection:bg-primary` (`#8B9DFF`) and `selection:text-on-primary` (`#080A10`).

---

## 5. Typography Scale

Exact scale tokens defined in the Stitch Design System and `tailwind.config`:

| Token | Font Family | Size | Weight | Line Height | Letter Spacing | Responsive Pairing / Screen Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display-xl` | Space Grotesk | `64px` | `500` | `70px` | `-1.92px` | Desktop (`md:` and up); paired with `display-xl-mobile` below `768px`. |
| `display-xl-mobile` | Space Grotesk | `32px` | `500` | `38px` | `-0.64px` | Mobile counterpart for `display-xl`. |
| `display-lg` | Space Grotesk | `48px` | `500` | `54px` | `-1.2px` | Desktop (`md:` and up); paired with `display-lg-mobile` below `768px`. |
| `display-lg-mobile` | Space Grotesk | `30px` | `500` | `36px` | `-0.6px` | Mobile counterpart for `display-lg`. |
| `headline-lg` | Space Grotesk | `36px` | `500` | `42px` | `-0.72px` | Desktop (`md:` and up); paired with `headline-lg-mobile` below `768px`. |
| `headline-lg-mobile` | Space Grotesk | `26px` | `500` | `32px` | `-0.52px` | Mobile counterpart for `headline-lg`. |
| `headline-md` | Space Grotesk | `28px` | `500` | `34px` | `-0.42px` | Used on Product engine headings and About Mission/Vision headings across all viewports. |
| `headline-sm` | Space Grotesk | `22px` | `500` | `28px` | `-0.22px` | Used on card headings (Solutions, Benefits, Workflow, Pricing tiers, Demo/Showcase titles). |
| `title-lg` | Space Grotesk | `18px` | `500` | `26px` | `0px` | Used on Capabilities card titles, Principles card titles, brand wordmark, and Material Symbols icon sizing (`text-title-lg`). |
| `body-lg` | Inter | `18px` | `400` | `28px` | `0px` | Hero subtitles, section lead paragraphs, and intro narratives. |
| `body-md` | Inter | `15px` | `400` | `24px` | `0px` | Standard card descriptions, section supporting text, and contact email on Contact page. |
| `body-sm` | Inter | `13px` | `400` | `20px` | `0px` | Dense UI panels, feature bullets, table rows, form inputs, validation messages, and footer links. |
| `label-lg` | Inter | `14px` | `500` | `20px` | `0px` | Navigation links, button labels, workspace tab labels, and form field labels. |
| `label-mono` | Geist Mono | `12px` | `500` | `16px` | `0.96px` | Section eyebrows, status badges, step indices, table column headers, and telemetry readouts. |
| `label-sm` | Geist Mono | `11px` | `400` | `16px` | `0.88px` | Defined in Stitch Design System; **not directly applied as a class** in any of the 7 screen HTML files (`11px` Geist Mono appears only as inline SVG `<text>` labels in Home's knowledge graph). |

---

## 6. Spacing System

### Named Spacing Tokens (Stitch Design System)

| Token | Value | Intended Role | Usage in 7 Approved Screens |
| :--- | :--- | :--- | :--- |
| `gutter-xs` | `4px` | Micro inline spacing | Defined in config; screens use Tailwind numeric scale (`gap-1`, `gap-1.5`). |
| `gutter-sm` | `8px` | Compact element gap | Defined in config; screens use `gap-2`, `gap-2.5`. |
| `gutter-md` | `16px` | Standard component gap | Defined in config; screens use `gap-4`, `p-4`. |
| `gutter-lg` | `24px` | Grid gutter & card padding | Defined in config; screens use `gap-6`, `p-6`, `px-6`. |
| `gutter-xl` | `32px` | Large container padding / gutter | Defined in config; screens use `gap-8`, `p-8`, `lg:px-8`. |
| `section-md` | `64px` | Medium vertical section rhythm | Defined in config; screens use `py-16` (`64px`). |
| `section-lg` | `96px` | Standard desktop vertical section padding | Defined in config; screens use `py-24` (`96px`). |
| `page-margin` | `24px` | Base mobile/tablet horizontal margin | Defined in config; screens use `px-6` (`24px`). |

### Actual Spacing Rhythm Observed Across Screens
- **Horizontal Container Padding:** `px-6` (`24px`) on mobile/tablet; `lg:px-8` (`32px`) at `1024px+`.
- **Vertical Section Padding:**
  - Standard sections: `py-24` (`96px`) mobile/tablet → `lg:py-32` (`128px`) desktop.
  - Compact/medium sections (Product Overview, Solutions CTA, Pricing Comparison, Contact): `py-20` (`80px`) → `lg:py-24` (`96px`) or `lg:py-28` (`112px`).
  - Hero top padding: `pt-20` (`80px`) → `lg:pt-28` (`112px`) (`pt-16` / `lg:pt-20` on Demo).
  - Footer vertical padding: `py-16` (`64px`).
- **Grid & Stack Gaps:**
  - Section header to content: `gap-12` (`48px`) or `gap-10` (`40px`).
  - Sticky split-screen column gap: `gap-12` (`48px`); standard 12-column gap: `gap-8 lg:gap-12` (`32px` → `48px`).
  - Card grid gaps: `gap-6` (`24px`) across Capabilities, Solutions, Benefits, Workflow, Pricing, Principles; `gap-4` (`16px`) for compact 2-up sub-cards.
  - Card internal padding: `p-6` (`24px`) for elevated/compact cards; `p-7` (`28px`) for action, workflow, benefit, and pricing cards; `p-8` (`32px`) for Mission/Vision and Demo/Contact panels; `p-7 lg:p-10` (`28px` → `40px`) for Product engine cards; `p-10 lg:p-14` or `p-10 lg:p-16` (`40px` → `56px`/`64px`) for large CTA containers.

---

## 7. Layout and Container Rules

- **Root Container Width:** Fixed maximum width `max-w-[1280px]` centered with `mx-auto`.
- **Readable Content Sub-Containers:**
  - Hero text & section headers: `max-w-2xl` (`672px`) or `max-w-3xl` (`768px`).
  - Body text line length: `max-w-prose` (`65ch`).
  - Footer brand blurb: `max-w-sm` (`384px`).
- **Z-Index Stacking Architecture:**
  - `z-0`: Persistent full-viewport spatial canvas (`#aether-3d-stage`, `fixed inset-0 pointer-events-none`).
  - `z-10`: `<main>` and `<footer>` document flow (`relative z-10`).
  - `z-40`: Sticky top navigation header (`sticky top-0 z-40`).
- **Overflow Rule (Critical for Sticky Layouts):**
  - `html, body` must use `overflow-x: clip` (never `overflow: hidden`) so native `position: sticky` split-screen columns function reliably without horizontal scrollbars.
- **Section Polarity Alternation:**
  - **Type A (`data-aether-section="transparent"`):** Transparent background letting `#aether-3d-stage` show behind editorial typography and translucent cards.
  - **Type B (`data-aether-section="solid-dark"`):** Opaque `bg-surface-secondary` (`#10141D`) bounded by `border-y` or `border-t`/`border-b` (`#252D3B`) to cleanly occlude the 3D scene behind dense product UI, comparison tables, and the footer.
- **Sticky Editorial Split-Screen:**
  - 12-column grid (`grid-cols-1 lg:grid-cols-12 gap-12 items-start`).
  - Left column: `lg:col-span-5 lg:sticky lg:top-28` (`112px` top offset, clearing the `64px` sticky header + `48px` breathing room).
  - Right column: `lg:col-span-7 flex flex-col gap-6`.

---

## 8. Grid and Responsive Breakpoints

### Breakpoint System
The Stitch `tailwind.config` does not override `theme.screens`, so the system uses Tailwind's standard breakpoints alongside verified Stitch canvas targets:

| Breakpoint / Viewport | Width | Usage Across Approved Screens |
| :--- | :--- | :--- |
| Mobile Baseline (default) | `< 640px` (Verified at `390px`) | Single-column stacks (`grid-cols-1`), mobile `-mobile` display/headline tokens, hamburger drawer visible, horizontal padding `24px`. |
| `sm:` | `640px` | Header `Get Started` button becomes visible (`hidden sm:inline-flex`); 2-column form rows (`sm:grid-cols-2`), 3-column vision pillars (`sm:grid-cols-3`), 2-column insights/findings (`sm:grid-cols-2`). |
| `md:` | `768px` (Tablet reference) | Desktop nav links appear (`hidden md:flex`) and mobile toggle hides (`md:hidden`); display/headline tokens step up from `-mobile` to desktop sizes; 2-column capability/mission grids (`md:grid-cols-2`), 3-column workflow/insights/principles (`md:grid-cols-3`). |
| `lg:` | `1024px` (Verified at `1280px`) | Full 12-column grids (`lg:grid-cols-12`), sticky split-screens (`lg:sticky lg:top-28`), 3-column Capabilities & Pricing (`lg:grid-cols-3`), horizontal container padding steps to `32px` (`lg:px-8`), vertical section padding steps to `lg:py-28` / `lg:py-32`. |
| `xl:` / `2xl:` | `1280px` / `1536px` | `NOT SPECIFIED` as explicit responsive utility prefixes in the screens (layout caps at `max-w-[1280px]`). |

### Common Grid Allocations (Desktop `lg:`)
- **Brand Intro / Product Overview:** `4 cols` (label/heading) + `8 cols` (content/cards).
- **Sticky Editorial Split-Screens (Solutions, Benefits) & Demo Workspace & Contact & About Split:** `5 cols` (sticky/intro column) + `7 cols` (card stack/form/output panel).
- **Home Product Showcase Workspace:** `4 cols` (query & pipeline rail) + `8 cols` (findings & knowledge graph).
- **Product Deep-Dive Engines:** `6 cols` (engine description) + `6 cols` (technical state card).
- **Footer:** `5 cols` (brand mark & summary) + `2 cols` (`PRODUCT`) + `2 cols` (`COMPANY`) + `3 cols` (`CONTACT`).

---

## 9. Border, Radius and Shadow Rules

### Border Radius Tokens

| Token | Value | Functional Usage |
| :--- | :--- | :--- |
| `sm` | `4px` | Inline focus-ring wrapper around brand logo link (`rounded-sm`). |
| `DEFAULT` (`rounded`) | `8px` | Buttons (`primary`, `secondary`, `icon`, `with-icon`), form inputs/selects/textareas, workspace tabs, compact inner sub-cards, confirmation/error boxes. |
| `md` | `12px` | Feature cards, audience cards, benefit cards, pricing cards, workflow cards, principles cards, comparison table wrapper, tablist bar. |
| `lg` | `16px` | Large primary frames: Product Showcase frame, Demo workspace frame, Product engine feature panels, Contact form container, Final CTA container. |
| `xl` | `24px` | Defined in Stitch Design System (`rounded-xl`); **not used** in the 7 screen markups. |
| `full` | `9999px` | Status/numeric/dot badges, progress bar track, platform pill, decorative terminal dots (`w-2.5 h-2.5`). |

### Border Rules
- **Width:** Consistent `1px` (`border`, `border-y`, `border-t`, `border-b`, `border-r`).
- **Default Color:** `#252D3B` (`border-border-subtle`), or `border-border-subtle/70` for subtle internal dividers.
- **Highlighted / Active Borders:**
  - `border-primary` (`#8B9DFF`): Recommended `Professional` pricing card; hover border on secondary buttons, icon buttons, elevated cards, interactive cards, and prompt buttons; focus border on inputs.
  - `border-primary/50`: Active pipeline step (`Insight Synthesis`) and Demo processing panel.
  - `border-secondary` (`#63E6D2`): Hover border on `card-action` audience cards; border on simulated contact confirmation banner.

### Shadow Rules
- **Box Shadows:** **None.** Zero `shadow-*` utilities or CSS `box-shadow` declarations appear in the Design System or any of the seven screens (`NOT SPECIFIED` / intentionally omitted in favor of tonal layering and `1px` borders).
- **Backdrop Blur:** `backdrop-blur-sm` (`4px` Tailwind default) on transparent-section cards and hero pill; `backdrop-blur-md` (`12px` Tailwind default) on sticky header, Contact form container, and large CTA containers.

---

## 10. Buttons and Interactive States

Canonical definitions from `components/button.html` and screen usage:

| Variant | Default Fill & Border | Text Style & Color | Padding / Size & Radius | Hover State | Focus-Visible State | Disabled State |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `button-primary` | `bg-primary` (`#8B9DFF`), no border | `Inter`, `label-lg` (`14px`, `500`), `text-on-primary` (`#080A10`) | `px-5 py-2.5` (`20px × 10px`, `40px` height), `rounded` (`8px`) | `hover:bg-on-primary-tint` (`#DEE1FF`) | `2px` solid `#8B9DFF` outline, `2px` offset | `opacity-40` (`40%`), `pointer-events-none` |
| `button-with-icon` | `bg-primary` (`#8B9DFF`), no border | `Inter`, `label-lg`, `text-on-primary` + leading `18px` (`text-title-lg`) Material Symbol icon (`gap-2`) | `px-5 py-2.5`, `rounded` (`8px`) | `hover:bg-on-primary-tint` (`#DEE1FF`) | `2px` solid `#8B9DFF` outline, `2px` offset | `opacity-40`, `pointer-events-none` |
| `button-secondary` | `bg-surface-card` (`#151B27`, or `/90` over spatial canvas), `1px solid #252D3B` | `Inter`, `label-lg`, `text-on-surface` (`#F5F7FA`) | `px-5 py-2.5` (`40px` height), `rounded` (`8px`) | `hover:border-primary` (`#8B9DFF`), `hover:bg-primary-tint` (`#141A33`) | `2px` solid `#8B9DFF` outline, `2px` offset | `opacity-40`, `pointer-events-none` |
| `button-icon` | `bg-surface-card` (`#151B27`), `1px solid #252D3B` | `text-on-surface` (`#F5F7FA`), `18px` Material Symbol icon | `w-10 h-10` (`40×40px`), `rounded` (`8px`) | `hover:border-primary` (`#8B9DFF`), `hover:text-primary` (in component kit) | `2px` solid `#8B9DFF` outline, `2px` offset | `NOT SPECIFIED` |
| Workspace Tab (`role="tab"`) | Active: `bg-primary` (`#8B9DFF`); Inactive: transparent | Active: `text-on-primary`; Inactive: `text-on-surface-muted` (`#9AA5B5`) | `px-4 py-2`, `rounded` (`8px`), `label-lg` | Inactive: `hover:text-on-surface` (`#F5F7FA`) | `NOT SPECIFIED` | `NOT SPECIFIED` |
| Example Prompt Pill (`.demo-example-btn`) | `bg-surface-card` (`#151B27`), `1px solid #252D3B` | `Inter`, `body-sm` (`13px`), `text-on-surface-muted`, `text-left` | `p-3` (`12px`), `rounded` (`8px`) | `hover:text-on-surface`, `hover:border-primary` | `NOT SPECIFIED` | `NOT SPECIFIED` |

- **Transition Timing (Buttons & Controls):** `200ms` (`duration-state-change`), `0ms` delay, `cubic-bezier(0.22, 1, 0.36, 1)` (`ease-state-change`).
- **Pressed / Active State:** `NOT SPECIFIED`.
- **Consistency Rule:** Primary and secondary CTAs placed side-by-side share the exact same `40px` rendered height (`px-5 py-2.5` with `20px` line-height).

---

## 11. Cards and Surface Styles

### Canonical Card Variants (`components/card.html`)

1. **Elevated Card (`card-elevated`):**
   - Fill: `bg-surface-card` (`#151B27`), `1px solid #252D3B` (`border-border-subtle`), `rounded-md` (`12px`), `p-6` (`24px`), `flex flex-col gap-4`.
   - Hover: `hover:border-primary` (`#8B9DFF`) over `250ms` (`duration-card-hover`, `cubic-bezier(0.22, 1, 0.36, 1)`).
   - Header: Horizontal flex (`justify-between`) pairing `title-lg` title with a `text-title-lg` Material Symbol icon alternating `text-primary` / `text-secondary`.
2. **Action Card (`card-action`):**
   - Fill: `bg-surface-card` (or `bg-surface-card/90 backdrop-blur-sm` on Type A transparent sections), `1px solid #252D3B`, `rounded-md` (`12px`), `p-6` (`24px`) in kit / `p-7` (`28px`) on Home & Solutions screens.
   - Hover: `hover:border-secondary` (`#63E6D2`) over `250ms`.
   - Header: Uppercase `label-mono` eyebrow (`text-secondary`) stacked above `headline-sm` title; optional `pt-4 border-t border-border-subtle` footer with `label-lg` action link and `arrow_forward` icon.
3. **Interactive Card (`card-interactive`):**
   - Anchor (`<a>`) card with `bg-surface-card`, `1px solid #252D3B`, `rounded-md` (`12px`), `p-6`, `gap-3`, `hover:border-primary` (`250ms`), and `2px` `#8B9DFF` `focus-visible` outline (`2px` offset). Header pairs `title-lg` with `north_east` icon (`text-secondary`).
4. **Pricing Tier Card:**
   - Standard (`Starter`, `Enterprise`): `bg-surface-card/90 backdrop-blur-sm`, `1px solid #252D3B`, `rounded-md` (`12px`), `p-7` (`28px`), equal-height stretch (`h-full flex flex-col justify-between gap-6`).
   - Recommended (`Professional`): `bg-surface-card/95 backdrop-blur-sm`, `1px solid #8B9DFF` (`border-primary`), `rounded-md` (`12px`), `p-7`. Feature bullet text steps up to `#F5F7FA` (`text-on-surface`) with `text-primary` checkmarks (vs. `text-on-surface-muted` and `text-secondary` checkmarks on Starter/Enterprise).
5. **Large Workspace / Form / CTA Surfaces:**
   - Workspace frames, Product engine split panels, Contact form container, and Final CTA banner use `rounded-lg` (`16px`) and `1px solid #252D3B`.

---

## 12. Navigation and Footer

### Sticky Global Header
- **Container:** `<header class="sticky top-0 z-40 w-full bg-surface/80 backdrop-blur-md border-b border-border-subtle">`.
- **Inner Bar:** `max-w-[1280px] mx-auto px-6 lg:px-8 h-16` (`64px` height), `flex items-center justify-between gap-6`.
- **Left Slot:** Orbital SVG mark (`24×24px`) + `AETHER` wordmark (`title-lg`).
- **Center Slot (Desktop `md:` and up):** 6 links (`Product`, `Solutions`, `Demo`, `Pricing`, `About`, `Contact`) in `Inter` `label-lg` (`14px`, `500`), `gap-5 lg:gap-7` (`20px` → `28px`).
  - Default link color: `text-on-surface-muted` (`#9AA5B5`), `hover:text-on-surface` (`#F5F7FA`) (`200ms`).
  - Active page state: `aria-current="page"` + `text-on-surface` (`#F5F7FA`).
- **Right Slot:**
  - `Get Started` (`button-primary`, visible `sm:` and up).
  - Hamburger toggle (`button-icon` `#mobile-menu-toggle`, `40×40px`, visible below `md:`).
- **Mobile Navigation Drawer (`#mobile-nav-drawer`):**
  - `bg-surface-secondary` (`#10141D`), `border-t border-border-subtle`, `px-6 py-5`, `flex flex-col gap-4`, hidden at `md:` and above. Stacks all 6 links plus a full-width `Get Started` primary button (`mt-2`).

### Global Footer
- **Container:** `<footer class="relative z-10 bg-surface-secondary border-t border-border-subtle py-16">` (`64px` vertical padding).
- **Upper Grid:** `grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10`:
  - Columns 1–5 (`lg:col-span-5`): `22×22px` orbital SVG + `AETHER` wordmark + `body-sm` platform description (`max-w-sm`).
  - Columns 6–7 (`lg:col-span-2`): `PRODUCT` (`label-mono`, `#F5F7FA`) + `body-sm` links (`#9AA5B5`, hover `#F5F7FA`).
  - Columns 8–9 (`lg:col-span-2`): `COMPANY` (`label-mono`, `#F5F7FA`) + `body-sm` links (`Solutions`, `About AETHER`, `Contact`).
  - Columns 10–12 (`lg:col-span-3`): `CONTACT` (`label-mono`, `#F5F7FA`) + placeholder email (`contact@aether-intelligence.example`, `body-sm`) + `SAN FRANCISCO // RESEARCH` (`label-mono`, `#63E6D2`).
- **Bottom Legal Bar:** `pt-8 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4` with `© 2026 AETHER. All rights reserved.` (`body-sm`) and `INTELLIGENCE BEYOND INFORMATION` (`label-mono`).
- **Social Links:** `NOT SPECIFIED` (omitted until real destinations are configured).

---

## 13. Form and Input Styles

Observed on the Contact form (`#aether-contact-form` on Home & Contact) and Demo prompt input (`#demo-prompt-input` on Home & Demo):

- **Field Labels:**
  - Standard Contact inputs: `Inter` `label-lg` (`14px`, `500`), `text-on-surface` (`#F5F7FA`), `gap-1.5` (`6px`) label-to-field spacing.
  - Demo prompt textarea: `Geist Mono` `label-mono` uppercase (`12px`, `500`), `text-primary` (`#8B9DFF`), `gap-2` (`8px`).
- **Text Inputs (`input`), Select (`select`), & Textarea (`textarea`):**
  - Fill: `bg-surface` (`#080A10`) on Contact page, Demo page, and Home Contact form; `bg-surface-card` (`#151B27`) on Home Demo textarea.
  - Border & Radius: `1px solid #252D3B` (`border-border-subtle`), `rounded` (`8px`).
  - Typography: `Inter` `body-sm` (`13px`, `400`, `20px` line-height), `text-on-surface` (`#F5F7FA`).
  - Padding: `px-3.5 py-2.5` (`14px × 10px`) for Contact inputs/select/textarea; `p-3.5` (`14px`) for Demo textarea.
  - Focus State: `focus:border-primary` (`#8B9DFF`) and `focus:ring-1 focus:ring-primary` (Tailwind Forms plugin).
  - Placeholder Text Color & Disabled Input State: `NOT SPECIFIED` (uses Tailwind Forms plugin defaults).
- **Validation & Feedback States:**
  - Inline field error: `Inter` `body-sm` (`13px`), `text-error` (`#FF897D`), hidden until validation fails (`Please enter your name.`, `Please enter a valid work email.`, `Please include a brief message.`).
  - Simulated confirmation banner (`#contact-success`): `p-4 rounded bg-secondary-tint border border-secondary text-on-secondary-tint font-body text-body-sm` (`#0B2421` fill, `#63E6D2` border, `#B5FFF1` text).
  - Form grid layout: `flex flex-col gap-5`, paired fields in `grid-cols-1 sm:grid-cols-2 gap-5`.

---

## 14. Reusable Component Design Rules

### Badges (`components/badge.html`)
- **Status Badge (`badge-status`):** `inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-tint border border-border-subtle text-on-secondary-tint font-label text-label-mono`. Includes a `6×6px` (`w-1.5 h-1.5`) `rounded-full bg-secondary` indicator dot. (Hero variant on Home & Product uses `bg-surface-card/85` with `text-secondary` text instead of `bg-secondary-tint`.)
- **Numeric Badge (`badge-numeric`):** `inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-primary-tint border border-border-subtle text-on-primary-tint font-label text-label-mono tabular-nums`.
- **Dot Badge (`badge-dot`):** `inline-block w-2 h-2 rounded-full bg-success` (`8×8px`, `#35C99A`) with `role="status"` and descriptive `aria-label`.

### Section Eyebrow & Heading Pattern
- Eyebrow: `label-mono` uppercase (`01 // THE VISION`, `02 // PRODUCT SHOWCASE`), alternating `text-primary` (`#8B9DFF`) and `text-secondary` (`#63E6D2`).
- Heading: `display-lg` (`48px`/`30px` mobile) for editorial statements; `headline-lg` (`36px`/`26px` mobile) for structured feature/comparison sections.
- Supporting Copy: `body-lg` (`18px`) or `body-md` (`15px`) in `text-on-surface-muted` (`#9AA5B5`).

### Pipeline Step Row & Progress Indicator
- **Completed Step:** `p-3 rounded bg-surface-card border border-border-subtle`, `check_circle` (`text-success`), `body-sm` label, right-aligned `label-mono tabular-nums` count (`18 DOCS`, `42 NODES`).
- **Active Step:** `p-3 rounded bg-primary-tint border border-primary/50`, `sync` (`text-primary`), `label-mono text-primary` status (`STRUCTURING`).
- **Simulated Processing Panel (`#demo-processing`):** `rounded-md bg-surface-card border border-primary/50 p-6 flex flex-col gap-4`, progress track `w-full h-1.5 rounded-full bg-surface-secondary` (or `bg-surface`), indicator bar `h-full bg-secondary` (`#63E6D2`) transitioning over `300ms` (`duration-surface-enter`).

### Data Comparison Table (Pricing Page)
- Outer wrapper: `overflow-x-auto rounded-md border border-border-subtle bg-surface`.
- Header row: `border-b border-border-subtle bg-surface-card`, `p-4`, `label-mono uppercase` (`Capability` muted, `Starter` on-surface, `Professional` primary, `Enterprise` secondary).
- Body rows: `divide-y divide-border-subtle`, `body-sm`, `p-4`, `tabular-nums` on numeric limits.

---

## 15. Page-Specific Visual Rules (All 7 Screens)

### 1. AETHER — Home (`1280 × 10247`)
14-section flagship single-page layout alternating Type A (Transparent) and Type B (Solid Dark `#10141D`):
1. **Navigation (Sticky `z-40`)**: Anchor links (`#product`, `#solutions`, `#demo`, `#pricing`, `#about`, `#contact`).
2. **Hero (Type A, `min-h-[88vh]`)**: Platform pill (`AETHER INTELLIGENCE // PLATFORM`), `display-xl` headline, `body-lg` subcopy, `Explore AETHER` (primary) + `Experience Demo` (secondary), bottom telemetry strip (`border-t border-border-subtle/70`) with `SCROLL TO EXPLORE SPATIAL SYSTEM` and `CAM.SYNC // 0.00` live scroll readout.
3. **Brand Introduction (Type A, `01 // THE VISION`)**: `4+8` column split; `display-lg` statement, `body-lg` narrative, and 3-column pillar strip (`INTELLIGENCE`, `CLARITY`, `TRUST`).
4. **Product Showcase (Type B, `02 // PRODUCT SHOWCASE`)**: `headline-lg` header + 3-tab switcher (`Research Workspace`, `Structured Insights`, `Report Preview`) above a `rounded-lg` `bg-surface` frame with `bg-surface-card` top bar (`SYNTHESIS ACTIVE` badge), `4+8` workspace split, inline `640×160` Knowledge Graph SVG, and 2-up Key Finding sub-cards.
5. **Capabilities (Type B, `03 // CORE CAPABILITIES`)**: 6 `card-elevated` cards in a `1 / 2 / 3` column grid (`AI Research`, `Intelligent Search`, `Data Analysis`, `Report Generation`, `AI Insights`, `Workflow Intelligence`).
6. **Solutions (Type A, Sticky Split-Screen)**: `5` sticky cols (`top-28`, `Intelligence for Every Industry.`) + `7` scrolling cols of 5 `card-action` cards (`AI Startups` through `Technology Organizations`).
7. **Benefits (Type B, Sticky Split-Screen)**: `5` sticky cols (`top-28`, `From Information to Intelligence.`) + `7` scrolling cols of 4 icon-paired cards (`Faster Research`, `Structured Insights`, `Clearer Decisions`, `Organized Workflows`).
8. **How It Works (Type A, `04 // HOW IT WORKS`)**: 3-column `md:grid-cols-3` step cards (`STEP 01` Discover Information, `STEP 02` Generate Intelligence, `STEP 03` Deliver Insights).
9. **Interactive Demo (Type B, `05 // INTERACTIVE DEMO`)**: `SIMULATED MVP DEMO` badge + `5+7` split workspace (`bg-surface` outer frame, `bg-surface-card/40` prompt column, 3 clickable example prompts, processing bar, executive summary + 2 insights).
10. **Pricing (Type A, `06 // PRICING`)**: `ILLUSTRATIVE MVP PRICING` label + 3-column tier grid (`Starter $29/mo`, `Professional $79/mo` highlighted with `border-primary` + `RECOMMENDED`, `Enterprise Custom`).
11. **About (Type B, `07 // ABOUT AETHER`)**: `5+7` split with `display-lg` heading, `body-lg` overview, and 2-column `MISSION` / `TECHNOLOGY PRINCIPLES` sub-grid.
12. **Contact (Type A, `08 // CONTACT`)**: `5+7` split with placeholder direct contact details on left and `rounded-lg bg-surface-card/90 backdrop-blur-md` form container on right (`textarea rows="4"`).
13. **Final CTA (Type A, `09 // GET STARTED`)**: `rounded-lg bg-surface-card/90 backdrop-blur-md p-10 lg:p-16` card with `display-lg` headline and `button-with-icon` (`Get Started`) + `button-secondary` (`Experience Demo`).
14. **Footer (Type B)**: 4-column `5+2+2+3` layout (`PRODUCT` includes 4 links).

### 2. AETHER — Product (`1280 × 3372`)
- **Product Hero (Type A):** Platform pill (`AETHER INTELLIGENCE // PRODUCT`), `display-xl` (`AETHER Intelligence.`), `body-lg` description, `Experience Demo` (primary) + `View Pricing` (secondary).
- **Product Overview (Type B):** `4+8` split (`01 // OVERVIEW`, `headline-lg` heading) paired with 2 `card` tiles (`Grounded Evidence`, `Repeatable Clarity`).
- **Deep-Dive Capabilities (Type A):** `02 // CAPABILITIES` (`display-lg`) + 5 stacked `rounded-lg p-7 lg:p-10` 12-column (`6+6`) engine cards (`AI Research`, `Intelligent Search`, `Data Analysis`, `Report Generation`, `Workflow Intelligence`), each pairing left narrative (`headline-md`) with a right `bg-surface` status sub-card.
- **Product CTA (Type A):** `rounded-lg bg-surface-card/90 backdrop-blur-md p-10 lg:p-14` (`03 // NEXT STEP`, `display-lg`, `Experience Demo` + `Contact Sales`).

### 3. AETHER — Solutions (`1280 × 2619`)
- **Solutions Hero (Type A):** Mono eyebrow (`SOLUTIONS // BY AUDIENCE`), `display-xl` (`Intelligence for Every Industry.`), `body-lg` lead.
- **Audience Workflows (Type A, Sticky Split-Screen):** `5` sticky cols (`top-28`, `AUDIENCE WORKFLOWS`, `display-lg`) + `7` scrolling cols of 5 `rounded-md p-7` cards (`AI Startups`, `Research Teams`, `Businesses`, `Automation Agencies`, `Technology Organizations`), each separating `Challenge:` (`body-md` muted) from `AETHER Solution:` (`body-sm` primary text above `pt-3 border-t border-border-subtle`).
- **Solutions CTA (Type B):** Horizontal banner (`py-20 lg:py-24`) with `headline-lg` text on left and `Experience Demo` + `Contact Sales` buttons on right.

### 4. AETHER — Demo (`1280 × 1431`)
- **Demo Header (Type A):** Compact top spacing (`pt-16 pb-10 lg:pt-20 lg:pb-12`), `display-lg` headline (`Experience AETHER Intelligence.`), `body-md` intro, and `SIMULATED MVP DEMO` status pill.
- **Interactive Research Workspace (Type B Container on Type A Ground):** `rounded-lg bg-surface-secondary border border-border-subtle` `5+7` split: left `bg-surface-card/40` prompt input (`bg-surface`), 3 example buttons, `Generate Insights` + `Reset`; right simulated processing panel + `h2` (`headline-sm`) result header, summary, 2 insights, and inline `bg-surface` CTA strip (`Get Started`).

### 5. AETHER — Pricing (`1280 × 1986`)
- **Pricing Hero (Type A):** `PRICING // SUBSCRIPTION PLANS`, `display-xl` (`Transparent plans for every stage.`), `body-lg` disclaimer, right-aligned `ILLUSTRATIVE MVP PRICING`.
- **Three Pricing Cards (Type A):** `lg:grid-cols-3 gap-6` (`Starter $29/mo`, `Professional $79/mo` with `border-primary` and `RECOMMENDED`, `Enterprise Custom`).
- **Plan Comparison Table (Type B):** `PLAN COMPARISON`, `headline-lg` heading, horizontally scrollable `rounded-md border border-border-subtle bg-surface` table comparing 5 capability rows across all 3 plans.

### 6. AETHER — About (`1280 × 2022`)
- **About Hero (Type A):** `ABOUT // AETHER`, `display-xl` (`Clarity and trust in every research cycle.`), `body-lg` intro.
- **Mission & Vision (Type B):** 2-column `md:grid-cols-2 gap-8` `p-8 rounded-md bg-surface-card` cards (`01 // MISSION`, `02 // VISION`) using `headline-md` titles.
- **Principles (Type A):** `03 // PRINCIPLES` (`display-lg`) + 3-column `md:grid-cols-3 gap-6` principle cards (`Traceability by Default`, `Structured Rigor`, `Restrained Design`) + `Experience Demo` / `Contact AETHER` action row.

### 7. AETHER — Contact (`1280 × 1431`)
- **Single Main Contact Section (Type A, `py-20 lg:py-28`):** `5+7` column split. Left column features `CONTACT // AETHER`, `display-xl` (`Start a conversation.`), `body-lg` copy, and `BUSINESS CONTACT (PLACEHOLDER)` (`contact@aether-intelligence.example` in `body-md`, `San Francisco, CA — Research & Product` in `body-sm`). Right column hosts the `rounded-lg bg-surface-card/90 backdrop-blur-md p-6 lg:p-8` form (`textarea rows="5"`, inline error states, simulated confirmation banner).

---

## 16. Iconography and Image Guidelines

- **Icon Library (Prototypes):** Google `Material Symbols Outlined` (`wght,FILL@100..700,0..1`), displayed inline at `18px` (`text-title-lg`), `line-height: 1`, `aria-hidden="true"`. *(Note: `REQUIREMENTS.md` proposes Lucide React for production engineering; Stitch screens and `components/*.html` use Material Symbols Outlined.)*
  - **Approved Screen Icons:** `neurology`, `manage_search`, `analytics`, `description`, `lightbulb`, `account_tree`, `bolt`, `hub`, `verified`, `layers`, `check_circle`, `sync`, `arrow_forward`, `south`, `menu`, `check` (plus `north_east` in `components/card.html`).
- **Inline Vector Graphics:**
  - **Brand Logo SVG:** `24×24` (header) / `22×22` (footer) geometric orbital mark using `#8B9DFF`, `#63E6D2`, and `#F5F7FA`.
  - **Knowledge Graph Topology SVG (Home Showcase):** `viewBox="0 0 640 160"`, `w-full h-36`, `role="img"` with accessible `aria-label`, `1.5px` connecting lines (`#252D3B`, `#8B9DFF`, `#63E6D2`), radial nodes (`#151B27`, `#141A33`, `#0B2421`, `#F5F7FA`), and `11px` `Geist Mono` node labels.
- **3D Spatial Visuals:** Rendered on fixed `<canvas id="aether-3d-canvas">` using obsidian-navy depth, metallic indigo/cyan/alabaster orbital rings, frosted-glass discs, and connected data nodes (see [`docs/ANIMATION.md`](./ANIMATION.md)).
- **Raster Images & Photography:** **None.** The approved visual direction uses zero photography or raster assets, and strictly prohibits fabricated customer logos or avatars.

---

## 17. Design Accessibility

- **Contrast Discipline:** High-contrast cool white (`#F5F7FA`) and slate (`#9AA5B5`) on dark obsidian-navy surfaces (`#080A10`, `#10141D`, `#151B27`); dark `#080A10` (`on-primary` / `on-secondary` / `on-success` / `on-error`) text on bright accent fills (`#8B9DFF`, `#63E6D2`, `#35C99A`, `#FF897D`); pale tinted text (`#DEE1FF`, `#B5FFF1`) on dark tinted pills (`#141A33`, `#0B2421`).
- **Focus Indicators:** `2px` solid `#8B9DFF` (`outline-primary`) with `2px` offset (`focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`); form controls apply `focus:border-primary focus:ring-1 focus:ring-primary`.
- **Semantic Landmarks & ARIA:**
  - `<header>`, `<nav aria-label="Primary Navigation">`, `<nav aria-label="Mobile Navigation">`, `<main>`, `<section>`, `<article>`, `<footer>`.
  - Active page link marked with `aria-current="page"`.
  - Mobile toggle uses `aria-label`, `aria-expanded`, and `aria-controls="mobile-nav-drawer"`.
  - Workspace switcher uses `role="tablist"`, `role="tab"`, and `aria-selected`.
  - Status badges, simulated processing indicator, and contact confirmation use `role="status"` (with `aria-live="polite"` on `#demo-processing`).
  - Decorative icons, dots, and `#aether-3d-stage` carry `aria-hidden="true"`.
- **Reduced Motion:** `prefers-reduced-motion: reduce` disables continuous orbital rotation and scroll-linked interpolation, settling the spatial background into a static frame.

---

## 18. Desktop, Tablet and Mobile Design Rules

| Dimension | Desktop (`1024px+`, verified at `1280px`) | Tablet (`768px–1023px`, `md:`) | Mobile (`< 768px`, verified at `390px`) |
| :--- | :--- | :--- | :--- |
| **Container Padding** | `32px` (`lg:px-8`), max width `1280px` | `24px` (`px-6`) | `24px` (`px-6`) |
| **Section Vertical Rhythm** | `96px`–`128px` (`lg:py-24` to `lg:py-32`) | `80px`–`96px` (`py-20` to `py-24`) | `80px`–`96px` (`py-20` to `py-24`) |
| **Navigation** | Horizontal 6-link nav (`gap-7`) + `Get Started` CTA | Horizontal 6-link nav (`gap-5`) + `Get Started` CTA | Brand mark + `Get Started` (`640px+` only) + `40×40px` hamburger drawer |
| **Display & Headline Scale** | `display-xl` (`64px`), `display-lg` (`48px`), `headline-lg` (`36px`) | Same as desktop (`md:` tokens activate at `768px`) | `display-xl-mobile` (`32px`), `display-lg-mobile` (`30px`), `headline-lg-mobile` (`26px`) |
| **Grid Columns** | `12`-column splits (`4+8`, `5+7`, `6+6`), `3`-column cards, `4`-column footer | `1`-column main splits; `2`-column cards/missions/footer (`sm:`/`md:`); `3`-column workflow/principles (`md:`) | Single-column vertical stack (`grid-cols-1`); `2`-column sub-grids only above `640px` (`sm:`) |
| **Sticky Split-Screens** | Active (`lg:sticky lg:top-28`, `112px` offset) | Disabled (natural vertical stack) | Disabled (natural vertical stack) |
| **Spatial Canvas Complexity** | `28` nodes, `2` discs, `3` rings (Home), `fov: 620`, `dpr <= 2` | Desktop parameters apply at `768px+`; `NOT SPECIFIED` as a separate tablet tier | `14` nodes, `1` disc, reduced connection radius (`85px` vs `130px`), `fov: 410`, centered `cx: 0.56 * width`, `cy: 0.40 * height` |
| **Overflow & Tables** | No horizontal overflow (`overflow-x: clip`) | Pricing comparison wrapped in `overflow-x-auto` | Pricing comparison horizontally scrollable inside `overflow-x-auto`; page `overflow-x: clip` |
