# SPEC.md — Black, White and Gold Site System

> **Status**: `FINALIZED`

## Vision
Extend the homepage's minimal luxury direction into a consistent black, white and gold visual system, with polished scroll motion that remains responsive and accessible, while ensuring each service presents its matching preview.

## Goals
1. **Unify the palette** — Replace the site's violet and orange brand accents with black, white and coordinated gold tones across sections, navigation, contact, footer and hero imagery.
2. **Correct service preview mapping** — The E-commerce service must render its storefront preview.
3. **Refine responsive hero layout** — Align hero content to the shared `max-w-6xl` grid, use a single uncropped editorial product image as a full-bleed background behind the text with a dark legibility wash, use the headline “High-Converting Websites Built for Real Growth.”, and keep the headline and primary actions together in the first viewport beneath the header.
4. **Polish page motion** — Keep native smooth scrolling, synchronize section reveals and process progression with GSAP ScrollTrigger, and make the interactive service transition deliberate.
5. **Keep motion accessible** — Respect reduced-motion preferences and pointer capabilities; content remains visible without animation.

## Non-Goals (Out of Scope)
- Changing package, service, or company copy.
- Adding a smooth-scroll dependency or new animation library.
- Deploying or pushing production changes.

## Constraints
- Use the installed Next.js 16 App Router conventions and existing GSAP/Three.js dependencies.
- Preserve current uncommitted user changes.
- Respect `prefers-reduced-motion` and the static export configuration.

## Success Criteria
- [x] No violet or orange brand accents remain in the site UI or 3D screens; gold remains legible on light and dark surfaces.
- [x] E-commerce selection renders the E-commerce preview branch.
- [x] Hero content uses the same horizontal container as the main sections.
- [x] Hero headline and device visual adapt without a hard minimum column width.
- [x] Replacement hero image bleeds behind the headline without obscuring copy, and the CTA row fits cleanly in the first desktop viewport.
- [x] Scroll reveals and process progression use one restrained GSAP system; native scroll remains in control.
- [x] Reduced-motion users see visible, static content and no scroll-linked animation.
- [x] Typecheck, lint, and production build complete successfully.

## Technical Requirements

| Requirement | Priority | Notes |
|-------------|----------|-------|
| Black, white and gold palette | Must-have | Gold foregrounds and button text must retain readable contrast. |
| Fix E-commerce service ID match | Must-have | Match `lushData.ts` exactly. |
| Responsive hero grid and type | Must-have | Shared `max-w-6xl`; fluid columns and headline sizing. |
| Scroll-linked motion | Must-have | Use existing GSAP; no scroll hijack or added dependency. |
| Reduced-motion behavior | Must-have | Keep content visible and disable scroll-linked motion. |

---

*Last updated: 2026-12-04*
