# Mall of America Interactive Sales Deck — Design & Engineering Write-up

## 1) What I built

A browser-based interactive sales deck for Mall of America that behaves more like a premium deal-room experience than a marketing site. The experience is non-linear, chapter-based, and designed to support three commercial conversations: leasing, sponsorship, and event hosting.

The deck opens with a cinematic arrival moment driven by GSAP stagger animations, then moves through four core business chapters: regional gravity, leasing strength, entertainment-driven dwell time, and sponsorship inventory. Two dedicated deep-dive modules expand the story further:

- **Sponsorship Tiers**: An interactive tabbed component with three sponsorship categories (Digital Signage, Custom Activations, Hotel Partners), each with custom conceptual renders and detailed capability breakdowns.
- **Events Module**: An accordion-style venue explorer with expandable cards, custom venue imagery, and direct booking CTAs.

The closing section turns the narrative into direct next steps across all three commercial paths.

## 2) Design rationale

The main design goal was to make the property feel large, high-value, and commercially flexible within the first few seconds. That meant using oversized typography (Cormorant Garamond for display, Sora for body), restrained chrome, warm premium materials (sand, ember, forest tones), and a media-first right rail in the hero instead of a traditional slide layout.

The chapter map is intentionally always close at hand because the assignment called for non-linear navigation. In a real sales conversation, different prospects care about different angles first. A retailer may want leasing proof immediately, while a brand partner may want activations or events. The deck is built so the presenter or viewer can jump directly into the strongest lane without losing the overall narrative.

The copy avoids sounding like a general tourism page. Instead, every section is framed in sales language: audience quality, dwell time, launch potential, signage inventory, and conversion paths.

## 3) Technical approach

### Architecture

The app is built with Next.js 16 (App Router), TypeScript, and Tailwind CSS v4. The architecture follows a clear separation:

- **Content layer** (`src/content/mall-of-america.ts`): A fully typed data model that drives all sections, metrics, venue cards, sponsorship tiers, and action items. The shell never hardcodes content—everything flows from this single source.
- **Rendering layer** (`src/components/experience-shell.tsx`): A single "deck engine" component that consumes the content model and renders all sections, navigation, and interactive modules.
- **Media layer** (`src/components/auto-media.tsx`): A self-managing media component with its own IntersectionObserver for play/pause lifecycle and CSS scale transitions for entrance effects.

### Why GSAP over native CSS or Framer Motion

GSAP with ScrollTrigger was chosen deliberately over CSS `@keyframes` or Framer Motion for several reasons:

1. **Scroll-linked orchestration**: ScrollTrigger provides precise control over when animations fire relative to scroll position, with `toggleActions` for reverse behavior. CSS animations can't reverse on scroll-out.
2. **Stagger across dynamic NodeLists**: GSAP's `gsap.utils.toArray()` and `stagger` work directly with DOM queries, which is critical when sections are data-driven and rendered in a loop.
3. **Performance**: GSAP batches DOM reads/writes and uses `requestAnimationFrame` internally. All animations are constrained to `transform` and `opacity` to avoid layout thrash.
4. **Cleanup**: `gsap.context()` provides a single teardown mechanism (`ctx.revert()`) that removes all ScrollTrigger instances and resets inline styles on unmount—essential for React's strict mode.

### Navigation system

Navigation uses hash-based deep links (`/#why-here`, `/#events`) plus active-section tracking with IntersectionObserver. The observer uses asymmetric root margins (`-18% 0px -48% 0px`) to detect the "most visible" section and update the chapter indicator in the floating nav bar. This gives the deck a presentation feel while keeping it linkable and shareable.

### Media handling

The `AutoMedia` component uses a two-phase IntersectionObserver strategy:
- At 18% visibility: lazy-load the `<video>` element (deferred `<source>` injection).
- At 55% visibility: trigger `.play()` on the video.
- On exit: `.pause()` the video to conserve resources.

Videos are always `muted`, `playsInline`, and `loop`. The component respects `prefers-reduced-motion` by skipping video entirely and showing poster images only.

## 4) Source Validation

All factual business claims were aligned back to official Mall of America pages to ensure the deck acts as an accurate commercial tool. The repo keeps a complete source log in `docs/sources.md`.

## 5) Performance decisions

The performance goal was to keep the experience feeling premium without turning it into a heavy video site:

- Poster images render immediately so first paint is strong even before video plays.
- Below-the-fold video only loads when its section approaches the viewport (IntersectionObserver at 18% threshold).
- AI-generated images are converted from PNG to optimized WebP (79-83% size reduction).
- All GSAP animations use `transform` and `opacity` exclusively—no layout properties are animated.
- The deck remains fully static-renderable through Next.js for fast initial load.
- `next/image` with AVIF/WebP format negotiation is used for poster images via `next.config.ts`.

## 6) What I would improve next

With more time, I would add:

- **Leasing paths module**: Category tabs (flagship, pop-up, F&B, entertainment) with tailored pitch content and space availability data.
- **Richer sponsorship visuals**: Actual placement mockups showing brand logos on specific signage locations within the property.
- **Shorter custom-cut video clips**: Section-specific video loops rather than relying on the official hero reel for multiple sections.
- **Analytics**: Event tracking on chapter navigation, CTA clicks, and tier/venue interactions to measure engagement.
- **Lighthouse optimization**: A dedicated performance pass against the deployed Vercel URL, including font subsetting and critical CSS extraction.
