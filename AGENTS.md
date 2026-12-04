<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project Skills

For every task in this workspace, use applicable skills from `.agents/skills/` before planning or editing code.

### Skill routing

1. Discover and inspect `.agents/skills/` for a skill whose `description` matches the task.
2. Always load the frontend router first for implementation work:
   - `.agents/skills/frontend-ai-skills/70-frontend-skill-router/SKILL.md`
3. For PionDigital UI, branding, headers, mega menus, navigation, layout, or screenshot-based design work, load these in order:
   - `.agents/skills/pion-digital/SKILL.md`
   - `.agents/skills/frontend-ai-skills/68-ai-ui-generation/SKILL.md` for UI generation
   - `.agents/skills/frontend-ai-skills/66-screenshot-to-code/SKILL.md` when recreating from a screenshot
   - `.agents/skills/frontend-ai-skills/65-design-to-code/SKILL.md` when implementing a design specification
4. Route implementation skills to the smallest useful set:
   - Next.js work: `03-nextjs`
   - React components/hooks: `02-react`
   - CSS, Tailwind, or styling: `06-css`
   - Responsive layout: `07-responsive-design`
   - Accessibility or keyboard behavior: `11-accessibility`
   - Component architecture: `10-component-engineering`
   - GSAP animation: `22-gsap` or `23-gsap-scrolltrigger`
   - Motion/Framer Motion animation: `25-framer-motion` or `26-motion-react`
   - Performance, testing, debugging, or refactoring: use the matching numbered skill from `frontend-ai-skills/`
5. For Next.js implementation, also follow the Next.js rules above and read the relevant guide under `node_modules/next/dist/docs/` before changing APIs or conventions.
6. Treat a loaded skill as an implementation constraint, not optional reference material.
7. Do not load every available skill. Load only the router plus the smallest specialized set needed for the task.
8. If a relevant skill cannot be loaded, state that limitation and fall back to `design.md` plus the existing source conventions.

Never use a skill from `node_modules/` instead of the project skills under `.agents/skills/`.

## React Bits Component Requirement

For every homepage, section, hero, text effect, background, gallery, carousel, menu, cursor effect, micro-interaction, or other animated UI, first inspect the official React Bits component catalog and use an appropriate component from the 217+ React Bits components.

- Catalog: https://reactbits.dev/get-started/index
- Prefer source-owned TS + Tailwind variants such as Split Text, Blur Text, Shuffle, Scrambled Text, Scroll Reveal, Aurora, Dot Grid, Magnet Lines, Circular Carousel, Decay Card, Fold Text, and similar components from the official catalog.
- Add React Bits components as source in `src/components/react-bits/` using the official React Bits TS/Tailwind implementation or the matching source variant from the React Bits registry.
- Do not replace a suitable React Bits component with a plain CSS imitation or a custom generic animation implementation.
- Keep React Bits components composition-friendly and adapt colors, typography, spacing, and behavior to PionDigital's editorial design system.
- Use Framer Motion/Motion and GSAP alongside React Bits only as requested component behavior or supporting scroll/interaction behavior requires.
- Do not add Lenis or Three.js unless the user explicitly requests them for a specific implementation.
- Do not use the old `react-bits` npm package for React Native-style components; React Bits 2.0 components should be installed or copied from the official React Bits registry as source-owned web components.

## Motion.dev Requirement

Use Motion for React (formerly Framer Motion) for interactive React animation and layout behavior throughout the workspace.

- Documentation: https://motion.dev/docs/react
- Prefer `motion` elements, `AnimatePresence`, variants, springs, layout transitions, and shared layout animations.
- Use `useMotionValue`, `useSpring`, `useTransform`, `useVelocity`, `useScroll`, `useInView`, `useAnimate`, `useAnimationFrame`, `useDragControls`, `useReducedMotion`, and `MotionConfig` when they fit the interaction.
- Use `whileHover`, `whileTap`, `whileFocus`, `whileDrag`, `whileInView`, `drag`, `dragConstraints`, and layout props for gesture and state transitions.
- Use Motion for magnetic controls, hover/tap feedback, entrances, exits, staggered reveals, parallax, scroll-linked movement, shared element transitions, carousel motion, and responsive layout changes.
- Use GSAP for precise timelines, split text, scroll triggers, scrubbed sequences, and complex scroll choreography.
- Prefer transform, opacity, and layout-safe properties; respect `prefers-reduced-motion` and avoid per-frame React state updates.
- Do not replace suitable Motion behavior with plain CSS transitions or custom animation loops when a Motion API or hook is available.

## GSAP Core, Plugins, and Utilities

Use GSAP for precise timelines, sequenced motion, scroll choreography, text splitting, scrubbed effects, and complex animation state.

- Documentation: https://gsap.com/docs/v3/
- Core: use `gsap.to()`, `gsap.from()`, `gsap.fromTo()`, `gsap.set()`, `gsap.timeline()`, `gsap.delayedCall()`, `gsap.quickTo()`, `gsap.quickSetter()`, `gsap.context()`, `gsap.matchMedia()`, `gsap.ticker`, `gsap.defaults()`, `gsap.registerEffect()`, and `gsap.registerPlugin()` when relevant.
- Timeline and control APIs: use timeline labels, nested timelines, callbacks, stagger, repeat, yoyo, play/pause/reverse/restart, seek, progress, timeScale, tweenTo/tweenFromTo, and cleanup-safe revert/kill operations.
- Plugins: use `ScrollTrigger`, `ScrollSmoother`, `ScrollToPlugin`, `SplitText`, `TextPlugin`, `ScrambleTextPlugin`, `MorphSVGPlugin`, `DrawSVGPlugin`, `Flip`, `Draggable`, `Observer`, `MotionPathPlugin`, `Physics2DPlugin`, `PhysicsPropsPlugin`, `InertiaPlugin`, `GSDevTools`, `EaselPlugin`, `PixiPlugin`, `CustomEase`, `CustomBounce`, `CustomWiggle`, and `RoundPropsPlugin` when the implementation genuinely needs them.
- Utilities: use `gsap.utils.toArray()`, `gsap.utils.selector()`, `gsap.utils.clamp()`, `gsap.utils.wrap()`, `gsap.utils.mapRange()`, `gsap.utils.normalize()`, `gsap.utils.random()`, `gsap.utils.shuffle()`, `gsap.utils.snap()`, `gsap.utils.pipe()`, `gsap.utils.interpolate()`, `gsap.utils.distribute()`, `gsap.utils.getUnit()`, `gsap.utils.splitColor()`, and `gsap.utils.unitize()` for clean, reusable motion logic.
- ScrollTrigger: use trigger, start/end, pin/pinSpacing, scrub, markers, once, snap, toggleActions, toggleClass, onEnter/onLeave/onEnterBack/onLeaveBack, onUpdate/onToggle, invalidateOnRefresh, anticipatePin, containerAnimation, and fastScrollEnd appropriately.
- React: use `@gsap/react` and `useGSAP` for lifecycle-safe GSAP setup, and clean up timelines, ScrollTriggers, observers, split instances, and event listeners.
- Ease: prefer GSAP eases such as power, expo, sine, circ, back, elastic, bounce, rough, slow, steps, linear, CustomEase, CustomBounce, and CustomWiggle.
- Prefer transforms, opacity, and compositor-safe properties; respect `prefers-reduced-motion`; keep per-frame state outside React state and avoid animation leaks across route changes.
