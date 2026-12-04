---
name: motion-ui-stack
description: >-
  Implementation guide for combining Lenis (smooth scroll), React Bits (source-owned
  animated UI components), Motion / motion.dev (formerly Framer Motion), and GSAP 3
  (@gsap/react) to build interactive, high-craft UI/UX in React and Next.js. Use when
  designing or implementing animations, smooth scrolling, hero effects, scroll
  choreography, micro-interactions, layout transitions, or installing React Bits
  components.
---

# Motion & Interactive UI/UX Stack

Use this skill when building animated, scroll-choreographed, or interactive UI/UX with **Lenis**, **React Bits**, **Motion (`motion/react`)**, and **GSAP 3 (`@gsap/react`)**.

## Tool Selection Matrix

Choose the right tool for each job instead of mixing overlapping animation loops:

| Need | Primary Tool | Why |
| :--- | :--- | :--- |
| Pre-built text effects, backgrounds, cards, cursors, micro-interactions | **React Bits** | Source-owned TS + Tailwind components via `@react-bits` registry; customizable without opaque npm wrappers. |
| React state transitions, mount/unmount exits, layout/shared-element morphs, hover/tap/drag gestures | **Motion (`motion/react`)** | Declarative springs, `AnimatePresence`, `layout`/`layoutId`, and gesture props integrate directly with React state. |
| Sequenced timelines, `SplitText` choreography, pinned/scrubbed scroll narratives, `Flip` | **GSAP 3 + `@gsap/react`** | Deterministic timeline control, `ScrollTrigger` pinning/scrubbing, and automatic cleanup via `useGSAP`. |
| Momentum smooth scrolling across the document or scroll containers | **Lenis (`lenis/react`)** | Lightweight smooth scroll synced to `gsap.ticker` and `ScrollTrigger.update()`. |

## Core Architecture Rules

1. **Next.js App Router Boundaries**: Keep pages and layouts as Server Components by default. Isolate Lenis, React Bits, Motion, and GSAP inside dedicated `'use client'` leaf components or providers.
2. **Single Animation Frame Loop**: When Lenis and GSAP are both active, set `autoRaf={false}` on `<ReactLenis>` and drive `lenis.raf(time * 1000)` inside `gsap.ticker` with `gsap.ticker.lagSmoothing(0)`. Never run competing RAF loops.
3. **Avoid Fighting Over the Same Element**: Do not animate the same DOM node's `transform` or `opacity` simultaneously with both Motion and GSAP. Compose them at different levels (e.g., GSAP for section scroll choreography, Motion for inner interactive cards/buttons).
4. **Source-Owned React Bits**: Install TS + Tailwind (`-TS-TW`) variants into `src/components/react-bits/` using the configured `@react-bits` shadcn registry, then adapt typography, colors, and spacing to the project design system.
5. **Performance First**: Animate compositor-friendly properties (`transform`, `opacity`, `clip-path`). Avoid per-frame React state updates (`useState` inside scroll/animation callbacks)—use Motion values (`useMotionValue`) or GSAP `quickTo`/`quickSetter`.
6. **Accessibility (`prefers-reduced-motion`)**:
   - Wrap the app in `<MotionConfig reducedMotion="user">` for Motion.
   - Use `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)` for GSAP timelines and ScrollTriggers.
   - Disable or bypass Lenis smooth interpolation when reduced motion is preferred.

## Detailed References

Read only the reference file(s) needed for the current task:

- **Lenis Smooth Scrolling & GSAP Sync**: [references/lenis.md](./references/lenis.md)
- **React Bits Registry & Component Adaptation**: [references/react-bits.md](./references/react-bits.md)
- **Motion (`motion/react` / `motion.dev`)**: [references/motion.md](./references/motion.md)
- **GSAP 3 & `@gsap/react` (`useGSAP`)**: [references/gsap.md](./references/gsap.md)

## Validation Checklist

Before completing any motion or interactive UI/UX implementation:

1. Verify `npm run lint` and `npm run build` pass without hydration or SSR window/document errors.
2. Check cleanup on route navigation and unmount (`useGSAP` scope + `split.revert()`, Lenis listener removal).
3. Test desktop and mobile viewports (including touch scrolling, modals/drawers with `data-lenis-prevent`).
4. Verify keyboard focus visibility and `prefers-reduced-motion` behavior.
