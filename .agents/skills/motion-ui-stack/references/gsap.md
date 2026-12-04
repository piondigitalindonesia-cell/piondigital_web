# GSAP 3 & `@gsap/react` Reference

All GSAP 3 plugins—including `ScrollTrigger`, `SplitText`, `Flip`, `ScrollToPlugin`, `Observer`, `Draggable`, `DrawSVGPlugin`, `MorphSVGPlugin`, `ScrambleTextPlugin`, and `CustomEase`—are bundled in `gsap` and free to use.

## Setup & Lifecycle-Safe React Pattern (`useGSAP`)

Always use `useGSAP` from `@gsap/react` instead of raw `useEffect`. Pass `{ scope: containerRef }` so string selectors stay scoped to the component and all tweens, timelines, and ScrollTriggers revert cleanly on unmount.

```tsx
'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export function EditorialHero() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const split = SplitText.create('.hero-heading', {
          type: 'lines,words',
          mask: 'lines',
        });

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from(split.words, {
          yPercent: 100,
          opacity: 0,
          duration: 0.75,
          stagger: 0.04,
        }).from(
          '.hero-meta',
          { y: 20, opacity: 0, duration: 0.5, stagger: 0.08 },
          '-=0.35'
        );

        return () => {
          split.revert();
        };
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef}>
      <h1 className="hero-heading">Design systems built for motion</h1>
      <p className="hero-meta">Precision choreography with GSAP 3</p>
    </section>
  );
}
```

## Key Patterns & Gotchas

1. **Wait for Web Fonts with `SplitText`**: If line-splitting depends on custom web fonts, initialize `SplitText` after `document.fonts.ready` (and guard against unmount before the promise resolves) so line wraps measure accurately.
2. **Always Revert `SplitText`**: Return `() => split.revert()` inside `useGSAP` or `gsap.matchMedia()` so DOM nodes restore cleanly on unmount or breakpoint changes.
3. **ScrollTrigger Best Practices**:
   - Use `scrub: true` (or a number like `0.6`) for scroll-linked progress.
   - Use `pin: true` + `anticipatePin: 1` for pinned storytelling sections, and `invalidateOnRefresh: true` when values depend on viewport dimensions.
   - Call `ScrollTrigger.refresh()` after dynamic layout shifts or image loads.
4. **High-Frequency Pointer Tracking**: Use `gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' })` or `gsap.quickSetter()` for custom cursors and magnetic elements—never call `gsap.to()` directly on every `mousemove` without `overwrite: 'auto'`.
5. **Responsive & Accessibility via `gsap.matchMedia()`**: Group desktop-only pins/horizontal scrolls under `(min-width: 1024px) and (prefers-reduced-motion: no-preference)` so mobile layouts stay lightweight and accessible.
6. **Event Handlers**: Wrap imperative animations triggered by clicks/hovers with `contextSafe` returned from `useGSAP` so they are also cleaned up on unmount.
