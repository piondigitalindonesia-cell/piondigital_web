# Lenis Smooth Scroll Reference

Use the modern `lenis` package (`lenis` and `lenis/react`). Do **not** use deprecated `@studio-freight/lenis` or `@studio-freight/react-lenis`.

## When to Use

- Enable Lenis when smooth momentum scrolling is explicitly requested or part of the page's scroll choreography.
- Respect `prefers-reduced-motion`: skip smooth interpolation when the user prefers reduced motion.

## Next.js App Router Provider (Synced with GSAP ScrollTrigger)

Create a `'use client'` provider and wrap the layout children only when smooth scrolling is enabled:

```tsx
'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { ReactLenis, type LenisRef } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = lenisRef.current?.lenis;
    if (!lenis) return;

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off('scroll', onScroll);
      gsap.ticker.remove(update);
    };
  }, []);

  return (
    <ReactLenis
      ref={lenisRef}
      root
      autoRaf={false}
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        syncTouch: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
```

## Essential Hooks & Controls

- **`useLenis(callback, deps)`**: Subscribe to scroll events (`scroll`, `limit`, `velocity`, `direction`, `progress`) without triggering React re-renders.
- **Programmatic scrolling**: `lenis.scrollTo('#section', { offset: -80, duration: 1.2 })`.
- **Modal / Mobile Drawer Scroll Lock**:
  - Call `lenis?.stop()` when opening a full-screen overlay/drawer and `lenis?.start()` on close.
  - Add `data-lenis-prevent` (or `data-lenis-prevent-wheel` / `data-lenis-prevent-touch`) to nested scrollable containers (mega menus, code blocks, modals) so native inner scrolling works cleanly.
- **Dynamic Layout Changes**: After accordions, tabs, or async content change page height, call `lenis?.resize()` and `ScrollTrigger.refresh()`.
