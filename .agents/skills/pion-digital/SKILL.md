---
name: pion-digital
description: "Use when: designing or implementing PionDigital UI, website sections, headers, mega menus, navigation, branding, responsive layouts, animation, or Next.js frontend features."
---

# PionDigital Frontend Skill

## Header and Navigation

- Desktop: utility strip only when specified, primary navigation, real Pion logo, Services dropdown, and clipped red `Let's Talk` CTA.
- Services menu: wide light panel, editorial intro column, six service items in a two-column grid, line icons, and deliberate angular clipping.
- Mobile: compact header, slide-in panel from the right, inline navigation, Escape/close behavior, background scroll lock, and full-width CTA.
- Navigation labels follow `Home`, `About`, `Services`, `Portfolio`, `Insights`, and `Contact`.

## Implementation Rules

- Reuse existing components and Tailwind conventions before creating new abstractions.
- Use GSAP for precise animation and Lucide for consistent line icons.
- Use Motion for React entrance and staggered UI transitions when it provides a clearer implementation.
- Use server components by default; use client components only for interaction or browser APIs.
- Keep CMS payloads isolated behind `src/modules` and `src/infrastructure/wordpress`.
- Do not introduce Three.js for static navigation or dashboard-style decorative backgrounds.

## Validation

Before finishing frontend work:

1. Run `npm run lint`.
2. Run `npm run build`.
3. Check desktop and mobile widths.
4. Check keyboard focus, menu close behavior, and `prefers-reduced-motion`.
5. Compare the implementation against `design.md` and relevant reference images.
