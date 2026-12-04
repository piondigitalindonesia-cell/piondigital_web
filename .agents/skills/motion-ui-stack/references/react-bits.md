# React Bits Reference

**React Bits** (`https://reactbits.dev`) provides 200+ animated, source-owned React components delivered via the shadcn CLI registry. Never install the legacy `react-bits` npm package.

## Registry Setup

This project already configures the `@react-bits` registry in `components.json`:

```json
{
  "registries": {
    "@react-bits": "https://reactbits.dev/r/{name}.json"
  }
}
```

## Installing Components (`-TS-TW` Variant)

Always prefer the **TypeScript + Tailwind CSS** (`-TS-TW`) variant:

```bash
npx shadcn@latest add @react-bits/<ComponentName>-TS-TW
```

Examples:
- `npx shadcn@latest add @react-bits/SplitText-TS-TW`
- `npx shadcn@latest add @react-bits/BlurText-TS-TW`
- `npx shadcn@latest add @react-bits/ScrollReveal-TS-TW`
- `npx shadcn@latest add @react-bits/Aurora-TS-TW`
- `npx shadcn@latest add @react-bits/DotGrid-TS-TW`

Place or organize source-owned React Bits components under `src/components/react-bits/` so they stay cleanly separated from base primitives (`src/components/ui/`).

## Catalog Categories & Typical Use Cases

1. **Text Animations** (`SplitText`, `BlurText`, `Shuffle`, `ScrambledText`, `ScrollReveal`, `CircularText`, `ShinyText`, `RotatingText`)
   - Hero headlines, editorial display titles, section intros, and scroll-linked typography reveals.
2. **Backgrounds** (`Aurora`, `DotGrid`, `GridMotion`, `Waves`, `Particles`, `LetterGlitch`)
   - Subtle atmospheric hero backdrops or dark editorial feature bands. Avoid heavy WebGL/Three.js backgrounds unless explicitly requested.
3. **Components** (`TiltedCard`, `DecayCard`, `SpotlightCard`, `BounceCards`, `CircularGallery`, `AnimatedList`, `Dock`, `Stepper`, `Masonry`)
   - Portfolio showcases, interactive service cards, galleries, and navigation enhancements.
4. **Animations & Micro-Interactions** (`Magnet`, `MagnetLines`, `ClickSpark`, `GlareHover`, `StarBorder`, `FadeContent`, `AnimatedContent`)
   - Tactile CTA hover effects, magnetic buttons, cursor accents, and subtle reveal wrappers.

## Adaptation Checklist

- Add `'use client'` at the top of any React Bits file that uses hooks, browser APIs, GSAP, or Motion.
- Check peer dependencies required by the installed component (`gsap`, `motion`, `ogl`, `lucide-react`)—do not add `three` unless explicitly requested.
- Replace hardcoded colors, fonts, and spacing with the project's Tailwind tokens and CSS variables.
- Ensure `prefers-reduced-motion` degrades gracefully (instant reveal or static fallback).
