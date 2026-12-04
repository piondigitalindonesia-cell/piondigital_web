# Motion (`motion/react` / `motion.dev`) Reference

**Motion** (formerly Framer Motion / `framer.dev`) is installed as `motion` and imported from `motion/react` (not `framer-motion`).

## Core Import & Reduced Motion

```tsx
'use client';

import { motion, AnimatePresence, MotionConfig } from 'motion/react';
```

Wrap the client root or interactive layout tree in `<MotionConfig reducedMotion="user">` so transform/layout animations automatically respect system accessibility settings while preserving opacity cues.

## Primary Patterns

### 1. Entrances, Staggers & Viewport Reveals

```tsx
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 320, damping: 28 },
  },
};

<motion.ul
  variants={container}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true, amount: 0.2 }}
>
  {items.map((entry) => (
    <motion.li key={entry.id} variants={item}>
      {entry.title}
    </motion.li>
  ))}
</motion.ul>
```

### 2. Exit Animations with `AnimatePresence`

Use `AnimatePresence` for modals, mega menus, mobile drawers, toasts, and conditional tabs:
- `mode="sync"`: entering and exiting animate together (default).
- `mode="wait"`: exit completes before the next element enters (great for tab content).
- `mode="popLayout"`: exiting element leaves document flow immediately so siblings reflow smoothly with `layout`.

### 3. Layout & Shared-Element Transitions (`layout` & `layoutId`)

- Add `layout` to animate size/position reflows automatically (FLIP).
- Add `layout="position"` on text headings inside expanding cards to prevent aspect-ratio distortion.
- Use matching `layoutId` across conditional elements (e.g., active tab underline pill, expanding card-to-modal) for seamless morphing.

### 4. Gestures & High-Frequency Motion Values

- Gestures: `whileHover`, `whileTap`, `whileFocus`, `whileDrag`, `drag`, `dragConstraints`.
- Avoid React state for pointer/scroll tracking—use `useMotionValue`, `useSpring`, `useTransform`, `useVelocity`, and `useScroll`:

```tsx
const x = useMotionValue(0);
const smoothX = useSpring(x, { stiffness: 250, damping: 24 });
const rotate = useTransform(smoothX, [-100, 100], [-8, 8]);
```

- Use `useInView`, `useAnimate`, `usePresence`, `useIsPresent`, and `useReducedMotion` when imperative or lifecycle-aware control is needed.
