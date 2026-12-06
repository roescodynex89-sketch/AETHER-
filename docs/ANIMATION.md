# AETHER — Animation Specification

## 1. Purpose

This document defines the animation direction, motion behavior, scroll interactions, 3D visual system, and performance requirements for the AETHER AI Technology Brand Website.

The primary inspiration is:

https://creativemarketing.peachweb.io/

The reference website was analyzed through a video and frontend inspection.

Important: Recreate the motion principles, not the original website's branding, content, or exact layout.

## 2. Core Animation Direction

**Animation Style:** Scroll-Driven 3D Spatial Storytelling.

AETHER should use:
- Full-viewport 3D background.
- Scroll-linked 3D object transformations.
- Smooth inertia scrolling.
- Sticky editorial split-screen sections.
- Transparent and solid-background content sections.
- Minimal UI transitions.
- Product-focused motion design.

The animation should feel cinematic, controlled, sophisticated, and premium.

Avoid excessive entrance animations, unnecessary bouncing, and generic SaaS animations.

## 3. Main 3D Visual Concept

Create an abstract AI intelligence environment.

Visual elements:
- Floating metallic rings.
- Frosted-glass circular discs.
- Orbital structures.
- Abstract data nodes.
- Layered geometric forms.
- Subtle glowing connection lines.
- Depth-based 3D compositions.

Brand direction:
- Dark navy / near-black environment.
- Cool blue and cyan accents.
- Subtle violet highlights.
- Metallic and frosted-glass materials.

The 3D environment represents the AETHER Intelligence ecosystem.

Do not copy the reference website's terracotta and peach branding.

## 4. Initial Loading Animation

### Loading Experience

Optional premium preloader:

- AETHER logo.
- Circular progress indicator.
- Percentage indicator.
- Smooth progress animation.
- Short fade-out transition.

Suggested behavior:
- Progress indicator uses smooth cubic easing.
- Loading overlay fades out in approximately 300ms after critical assets are ready.
- Avoid artificial loading delays.
- Do not block the website unnecessarily.

The page must remain usable if 3D assets fail to load.

## 5. Hero Animation

### Hero Structure

- Full-viewport 3D scene.
- Large headline.
- Supporting description.
- Primary CTA.
- Secondary CTA.
- Floating AI intelligence objects.

### Animation Behavior

1. 3D objects appear in a composed spatial arrangement.
2. Objects rotate subtly.
3. Camera framing creates depth.
4. The visual environment responds to scrolling.
5. Headline and CTA remain readable.

Suggested headline:

"Intelligence Beyond Information."

Supporting text:

"Transform complex information into clarity, insights, and intelligent decisions."

Important:
The hero headline should not use excessive per-character animation.

## 6. Scroll-Driven 3D Animation

### Core Behavior

Use a persistent full-viewport 3D scene behind the scrolling HTML content.

As the user scrolls:
- Objects rotate.
- Rings change orientation.
- Discs shift position.
- Camera framing changes.
- Visual depth evolves.
- Object compositions transition between sections.

Animation must be linked to normalized scroll progress (0 to 1).

Use smooth interpolation rather than sudden jumps.

### Motion Principles

- Continuous scroll-linked animation.
- Smooth camera interpolation.
- Controlled object rotation.
- Subtle damping.
- No excessive motion.
- Maintain visual continuity between sections.

## 7. Section Background Behavior

Use two primary section types.

### Type A — Transparent / Spatial Sections

The fixed 3D scene remains visible.

Use for:
- Hero.
- Brand introduction.
- Product introduction.
- Solutions.
- Selected product storytelling sections.

### Type B — Solid Dark Sections

Use opaque dark backgrounds to cover the 3D scene.

Use for:
- Product feature details.
- Data and capability explanations.
- Pricing.
- Content-heavy sections.
- Footer.

This creates visual contrast between spatial storytelling and focused editorial contents.

## 8. Sticky Editorial Split-Screen

This is one of the most important animation patterns.

### Layout

Two-column structure:

Left:
- Sticky heading.
- Section label.
- Short description.

Right:
- Multiple vertically stacked cards.
- Feature explanations.
- Visual content.

### Behavior

- Left column remains pinned.
- Right column scrolls naturally.
- Sticky content releases when the section ends.
- Use native CSS position: sticky.
- Suggested sticky offset: 100px–120px.

### AETHER Applications

#### Solutions Section

Left:
"SOLUTIONS — Intelligence for Every Industry."

Right:
- AI Startups.
- Research Teams.
- Business Intelligence.
- Automation Agencies.

#### Benefits Section

Left:
"BENEFITS — From Information to Intelligence."

Right:
- Faster Research.
- Structured Insights.
- Clearer Decisions.
- Organized Workflows.

Do not invent business performance percentages or customer statistics.

## 9. Product Showcase Animation

Create a visual representation of AETHER Intelligence.

Suggested elements:
- Research interface.
- Data visualization.
- AI analysis panels.
- Structured report cards.
- Connected intelligence nodes.

Animation behavior:
- Subtle panel transitions.
- Smooth changes between interface states.
- Controlled floating elements.
- Data visualization transitions.
- Scroll-linked camera movement where appropriate.

The showcase should look like a premium AI product interface.

## 10. Interaction Animation

Keep micro-interactions subtle.

### Buttons
- Smooth background transitions.
- Subtle scale or position changes.
- 200ms–300ms transition duration.

### Navigation
- Smooth active-link transition.
- Subtle hover state.
- No unnecessary movement.

### Cards
- Subtle border and background transitions.
- Optional small visual movement.
- Avoid excessive image zoom.

### Forms
- Smooth focus transitions.
- Clear validation states.
- Loading and success feedback.

## 11. Scroll System

Recommended library:

**Lenis**

Purpose:
- Smooth scrolling.
- Wheel inertia.
- Consistent scroll behavior.
- Better coordination with scroll-driven animation.

Requirements:
- Native scrolling fallback.
- Sticky elements must work correctly.
- Avoid nested scroll conflicts.
- Respect touch scrolling.
- Do not break browser navigation or accessibility.

## 12. 3D Implementation

Recommended options:

### Option A — Three.js / React Three Fiber

Use for:
- Custom 3D scenes.
- Floating objects.
- Camera control.
- Scroll-linked transformations.
- Material and lighting control.

### Option B — Spline

Use for:
- Faster 3D scene creation.
- Interactive 3D assets.
- Exported visual experiences.

Choose one primary 3D approach after evaluating performance and design requirements.

Do not introduce multiple 3D engines unnecessarily.

## 13. Scroll Animation Implementation

Possible approaches:

- Motion / Framer Motion useScroll and useTransform.
- GSAP + ScrollTrigger.

Use these only when needed for advanced animation orchestration.

Native CSS sticky positioning should handle editorial sticky sections.

Avoid unnecessary animation libraries.

## 14. Animation Timing

| Animation | Suggested Timing |
|---|---|
| Loading overlay fade | 300ms |
| Button transition | 200–300ms |
| Navigation transition | 200–300ms |
| UI state transition | 200–400ms |
| 3D camera interpolation | Continuous |
| Scroll-linked rotation | Continuous |
| Sticky section | Scroll-distance based |

Use smooth easing such as:

cubic-bezier(0.22, 1, 0.36, 1)

3D interpolation should use subtle damping to avoid snapping.

## 15. Mobile Animation

Mobile behavior was not verified in the reference video.

Therefore, AETHER must define its own mobile strategy.

Requirements:
- Reduce 3D complexity.
- Reduce particle and object counts.
- Lower rendering resolution where necessary.
- Disable expensive visual effects on low-powered devices.
- Preserve important product storytelling.
- Maintain touch-friendly scrolling.
- Use static 3D renders or simplified scenes when necessary.

Never sacrifice usability for animation.

## 16. Performance Requirements

- Keep the 3D canvas fixed where appropriate.
- Use lazy loading for non-critical 3D assets.
- Pause or reduce rendering when the scene is not visible.
- Cap device pixel ratio at Math.min(window.devicePixelRatio, 2).
- Avoid unnecessary React re-renders during animation.
- Optimize geometry, textures, and materials.
- Avoid excessive GPU usage.
- Maintain smooth scrolling.
- Avoid layout shifts.
- Preserve sticky positioning.

Do not apply overflow: hidden to ancestors of sticky elements.

## 17. Accessibility

Respect:

prefers-reduced-motion: reduce

When reduced motion is enabled:
- Disable smooth-scroll hijacking.
- Replace complex 3D motion with a static visual.
- Disable continuous rotations.
- Keep essential content visible.
- Preserve navigation and sticky layout functionality.

## 18. Animation Do Not List

Do not:
- Add unnecessary fade-in to every section.
- Use excessive bounce animations.
- Add random floating objects everywhere.
- Use aggressive parallax.
- Delay page content for decorative loading.
- Use heavy 3D on mobile without optimization.
- Sacrifice readability.
- Copy the reference website's original brand identity.

## 19. Final Animation Experience

The final AETHER experience should combine:

1. Persistent 3D spatial storytelling.
2. Scroll-driven object and camera transformations.
3. Smooth inertia scrolling.
4. Sticky editorial split-screen layouts.
5. Transparent and solid-dark section transitions.
6. Minimal and purposeful UI interactions.
7. Responsive and accessible motion.

The overall experience should feel like a premium AI research company introducing an advanced intelligence platform.