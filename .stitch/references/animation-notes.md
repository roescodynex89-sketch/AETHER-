# Reference Animation Analysis

## Website
- **URL:** `https://creativemarketing.peachweb.io/`
- **Overall motion style:** Scroll-driven 3D spatial storytelling paired with smooth inertia scrolling, sticky editorial split-screens, and minimal, restraint-led UI transitions. Rather than relying on heavy per-element CSS entrance pop-ins, the site uses a persistent full-viewport 3D scene behind alternating transparent and solid-dark content bands to create depth and continuity.
- **Animation library (only if identifiable):**
  - **Lenis** (identifiable via `website-base.css` `.lenis` / `.lenis-smooth` / `.lenis-autoToggle` rules) for smooth wheel/scroll inertia.
  - **PeachWeb 3D Runtime (`pwb-scene` / `pwb-background`)** with Web Worker-based 3D rendering (unverified which underlying WebGL engine—such as Three.js or Spline—is bundled inside the protected script chunks).
  - **Vanilla JavaScript + SVG `stroke-dashoffset`** for the preloader progress ring (`_pwExecLoadingPageJavascript`).
  - No GSAP, ScrollTrigger, AOS, Framer Motion, Lottie, or Barba.js globals were detected.

---

## Initial Load

### Logo reveal
- **Status:** **Not verified.**
- **Notes:** The provided screencast starts at `00:00` with the hero section and navbar brand text (`Creative Marketing Agency`) already visible at full opacity. No CSS `@keyframes` or transition rules targeting the navbar logo were found in `styles.css`.

### Hero fade-in
- **Status:** **Not verified visually** (screencast begins post-load).
- **Observable code behavior:**
  1. **What moves or changes:** The full-screen loading overlay (`div#pwb-loading-wrap`) fades out to reveal the hero and 3D background underneath.
  2. **When the animation starts:** Once the loading sequence completes / 3D scene resolves.
  3. **How the animation behaves:** CSS opacity fade on `div#pwb-loading-wrap` (`transition: opacity 0.3s`), revealing the underlying page without a separate staggered hero text fade-in observable in the markup or CSS.
  4. **Approximate duration:** `0.3s` (`300ms`) for the loading overlay opacity fade-out (from `website-base.css`).

### Loading animation
- **Status:** **Verified in DOM/inline script** (not visible in the screencast because the recording starts after load).
- **Description:**
  1. **What moves or changes:** A circular SVG progress ring (`.pwb-loading-bar-circle`, `r="80"`, `164x164` SVG) draws around its circumference via `stroke-dashoffset`, while a centered percentage label (`.pwb-loading-bar-text`) counts up from `0%`.
  2. **When the animation starts:** Immediately on initial page execution via `window._pwExecLoadingPageJavascript()`.
  3. **How the animation behaves:** A `50ms` interval updates progress using a cubic ease-in-out curve (`x < 0.5 ? 4*x*x*x : 1 - Math.pow(-2*x+2, 3)/2`), pausing/stopping at `loadingStopAtTime = 4500ms` until the scene finishes loading, after which `#pwb-loading-wrap` fades out (`opacity` transition).
  4. **Approximate duration:** `~4.5s–6.0s` max progress ramp (`loadingDuration = 6000ms`, `loadingStopAtTime = 4500ms`), followed by a `0.3s` fade-out.

---

## Hero

### Split text
- **Status:** **Not observed / Not present.**
- **Notes:** The hero headline (`Elevate your marketing with AI Solutions.`) renders as standard text without per-character or per-word split-text wrappers or CSS keyframe reveals.

### 3D background
- **Status:** **Observed in screencast (`00:00–00:20`) and verified in DOM (`#ip1j` / `.pwb-scene`).**
- **Description:**
  1. **What moves or changes:** A full-viewport fixed 3D scene (`#ip1j`, `position: fixed; width: 100vw; height: 100vh; inset: 0; z-index: -1`) containing tilted, floating metallic/frosted-glass circular discs over a warm terracotta/copper/peach gradient backdrop. As the page scrolls, the discs rotate, shift position, and change camera framing.
  2. **When the animation starts:** Active immediately on the hero (`00:00`) and driven continuously by vertical scroll progress throughout the page (`00:00–00:20`).
  3. **How the animation behaves:** Continuous scroll-linked 3D camera/object interpolation. In the hero (`00:00`), multiple angled discs sit on the right half of the viewport; as scroll progresses (`00:01–00:03`, `00:09–00:12`, `00:15–00:20`), the discs rotate smoothly and re-frame behind transparent sections, while solid dark sections (`#000000` background) temporarily occlude the fixed 3D canvas.
  4. **Approximate duration:** Continuous / scroll-scrubbed (tied directly to scroll position and Lenis smooth-scroll damping rather than a fixed timer).

### Image or video animation
- **Status:** **Not observed.**
- **Notes:** No `<video>` elements exist in the DOM. The hero relies on the WebGL/3D `.pwb-scene` canvas rather than a background video or animated raster hero image.

---

## Scroll

### Image parallax
- **Status:** **Partially observed via 3D depth; standard 2D image parallax not observed.**
- **Notes:**
  - The fixed 3D background (`#ip1j`) creates strong depth separation against the foreground HTML content scrolling over it.
  - The feature section images (`00:06–00:08`: Feature 1, Feature 2, Feature 3) and dashboard mockup (`00:01–00:02`) scroll at a normal `1:1` rate with their containers; no independent `translateY` parallax offset was observed on 2D `<img>` elements.

### Section reveal
- **Status:** **Not observed.**
- **Notes:** Across the entire `00:00–00:20` scroll-through, sections (Solutions, Partners, Featured, Key Features, Testimonials, Pricing, Footer CTA) enter the viewport already at full `opacity: 1` and final position. No IntersectionObserver fade-in/slide-up reveals were observed in the screencast or CSS.

### Sticky sections
- **Status:** **Observed in screencast (`00:09–00:12`) and verified in `styles.css`.**
- **Description:**
  1. **What moves or changes:** The left-hand editorial column stays pinned while the right-hand stack of cards scrolls vertically beside it. Observed in two sections:
     - **Solutions (`00:09–00:10`, `#i1lwz-2-6-2-4`):** Left heading (`SOLUTIONS — Tailored for all business sizes.`) stays pinned while cards (*AI-Driven Ad Campaigns*, *Marketing Departments*, *Cross-Functional Collaboration*) scroll past on the right.
     - **Benefits (`00:11–00:12`, `#i1lwz-2-6-2-3-2`):** Left heading (`BENEFITS — Efficient. Scalable. Innovative.`) stays pinned while metric cards (`+48% Conversion Boost`, `-21%`, `21+ Years of Expertise`, `Happy Clients`) scroll past on the right.
     - *(Note: `#i1lwz-2-6-2-3` on Key Features also has `position: sticky` in CSS without a `top` offset, so it scrolls normally in the screencast at `00:06`.)*
  2. **When the animation starts:** When the section's top edge reaches `120px` from the top of the viewport (`position: sticky; top: 120px`).
  3. **How the animation behaves:** Native CSS `position: sticky` pinning with smooth scroll inertia (Lenis), releasing naturally when the right-hand card column finishes scrolling past the sticky container's bottom bound.
  4. **Approximate duration:** Tied to scroll distance across the height of the right-hand card stack (`~1.5s–2.0s` per sticky section in the screencast).

### Scroll-triggered animation
- **Status:** **Observed on the 3D background; not observed on DOM text/cards.**
- **Description:**
  1. **What moves or changes:** The 3D discs in `#ip1j` rotate, tilt, and shift camera angle as the user scrolls down the page (`00:00–00:03`, `00:09–00:12`, `00:15–00:20`).
  2. **When the animation starts:** Continuously triggered on scroll events / Lenis scroll progress.
  3. **How the animation behaves:** Smoothly interpolated scroll-scrubbed motion rather than one-shot threshold triggers.
  4. **Approximate duration:** Scrubbed to scroll velocity with smooth-scroll inertia.

---

## Hover

### Magnetic button
- **Status:** **Not verified / Not observed.**
- **Notes:** No magnetic cursor-following button behavior was observed in the screencast, and no `:hover` transform rules exist in `styles.css`.

### Image zoom
- **Status:** **Not verified / Not observed.**
- **Notes:** No card or image scale-on-hover transitions were observed in the screencast or found in `styles.css`.

### Cursor interaction
- **Status:** **Not verified / Not observed.**
- **Notes:** No custom cursor follower or pointer-reactive spotlight was observed in the screencast. *(Note: The arrow cursor graphic visible inside the "AI-Driven Ad Campaigns" card at `00:09` is a static illustration inside the card artwork, not an interactive cursor.)*

### Button hover effects
- **Status:** **Not verified in screencast.**
- **Notes:** `styles.css` contains no `:hover` rules for buttons or nav links. In the screencast (`00:00–00:20`), the "Solutions" nav item maintains a blue pill highlight throughout, and the cursor does not hover over CTA buttons during the scroll-through, so live hover states could not be verified.

---

## Page Transition

### Smooth route transition
- **Status:** **Not verified.**
- **Notes:** The site appears to be a single-page landing layout with anchor navigation (`Solutions`, `Features`, `AI Power`, `Pricing`). No multi-page route transitions occurred in the screencast.

### Page exit and entrance animation
- **Status:** **Not verified.**
- **Notes:** Could not be verified (single-page scroll observed; no route changes triggered).

---

## Mobile

### Simplified motion
- **Status:** **Not verified.**
- **Notes:** No mobile screencast was provided, and `styles.css` contains only layout/typography responsive breakpoints (`@media (max-width: 992px)` and `@media (max-width: 480px)`) with no animation-disabling media queries.

### No heavy 3D
- **Status:** **Not verified.**
- **Notes:** `#ip1j` (`pwb-background` / `pwb-scene`) is not hidden in the `max-width: 992px` or `max-width: 480px` CSS rules, so whether 3D rendering is simplified or disabled on mobile via JS could not be verified.

### Touch interaction differences
- **Status:** **Not verified.**
- **Notes:** `website-base.css` includes Lenis touch prevention rules (`.lenis [data-lenis-prevent-touch] { overscroll-behavior: contain; }`), indicating Lenis handles/respects touch scroll containers, but live touch inertia vs. desktop wheel inertia could not be verified.

---

## Animation Implementation Notes (for Aether)

### Recommended animation libraries
- **Smooth Scroll:** **Lenis** (`lenis`) — matches the reference site's fluid wheel inertia and pairs cleanly with sticky sections (`position: sticky`).
- **3D Background:** **Three.js** or **React Three Fiber** (with `@react-three/drei`) or **Spline** — to recreate the fixed full-viewport metallic/frosted disc scene driven by normalized scroll progress (`0 -> 1`).
- **Scroll & UI Transitions:** **GSAP + ScrollTrigger** (or **Motion / Framer Motion** `useScroll` + `useTransform`) if Aether adds subtle section reveals or parallax on top of the reference's baseline.

### Animation timing and easing
- **Preloader / Overlay Fade:** `300ms` (`0.3s`) linear/ease opacity fade-out once assets are ready; cubic ease-in-out (`4x^3` / `1 - (-2x+2)^3 / 2`) for progress indicator smoothing.
- **Scroll-Linked 3D:** Continuous `0..1` scroll progress with subtle damping/lerp (`lerp: 0.08–0.1` in Lenis / `THREE.MathUtils.damp`) so camera and disc rotations settle smoothly without snapping.
- **UI Micro-interactions (recommended addition for Aether):** `200ms–300ms` `cubic-bezier(0.22, 1, 0.36, 1)` for button hover states and nav pill transitions, since the reference itself is very minimal here.

### Performance considerations
- **Fixed 3D Canvas Occlusion:** Keep the 3D `<canvas>` fixed (`position: fixed; inset: 0; z-index: -1`) and use opaque section backgrounds (`#000000`) to cover it in middle sections, or pause/throttle 3D rendering (`frameloop="demand"` or IntersectionObserver) when fully occluded by solid dark sections to save GPU cycles.
- **Off-Main-Thread / Pixel Ratio:** Cap `devicePixelRatio` at `Math.min(window.devicePixelRatio, 2)` on the WebGL renderer to avoid fill-rate bottlenecks on 4K/Retina displays.
- **Sticky Positioning:** Never apply `overflow: hidden` on ancestors of `position: sticky` elements (`top: 120px`); use `overflow-x: clip` if horizontal clipping is needed.

### Reduced-motion accessibility
- **Status on reference site:** **Not verified / Not present in CSS.** No `@media (prefers-reduced-motion: reduce)` rules were found in `styles.css` or `website-base.css`.
- **Implementation for Aether:**
  - Respect `window.matchMedia('(prefers-reduced-motion: reduce)')` in JS and `@media (prefers-reduced-motion: reduce)` in CSS.
  - Disable Lenis smooth-scroll hijacking (fall back to native scroll) and freeze the 3D background at a static resting keyframe or replace it with a static high-res render when reduced motion is enabled.
  - Keep `position: sticky` layouts functional, as sticky positioning is structural rather than vestibular motion.
