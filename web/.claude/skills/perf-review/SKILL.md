---
name: perf-review
description: Audit a page/feature for rendering, bundle size, hydration, and animation performance (Core Web Vitals) and fix bottlenecks that are safe to fix automatically. Use after building or modifying any UI, or when the user mentions performance, LCP, bundle size, hydration, slow page, or Core Web Vitals.
---

# Performance Review Agent

Standards: `/design-system/05-motion.md` (animation cost rules) and
`12-definition-of-done.md` gate 8 (production-ready: no CLS, images sized and
lazy). Runs alongside `ux-review`, `accessibility-review`, and `mobile-review`
as part of the Definition of Done loop — never the only check before shipping.

## Audit procedure

Run every check; collect all findings; fix what's safe; report the rest.

1. **Rendering** — client components that don't need interactivity (no
   `useState`/`useEffect`/event handlers) should not have `"use client"`.
   Server Components by default; push `"use client"` to the leaf.
2. **Bundle size** — large deps imported for one function (e.g. a whole
   date library for one format call, a whole icon set for one icon). Check
   for barrel imports (`import { X } from "big-lib"` pulling the whole
   package when a deep import exists). Flag anything >50KB gzipped added by
   this change.
3. **Hydration** — mismatches between server and client render (dates,
   random values, `window`/`localStorage` reads during render instead of
   `useEffect`); unnecessary hydration of static content (should be server
   component or `next/dynamic` with `ssr: false` only if genuinely
   client-only).
4. **Animation performance** — per `05-motion.md`: only `opacity`/`transform`
   animate freely; `width`/`height`/`top`/`left`/`margin`/`padding` never
   animate (layout thrash). `transition: all` is banned. Flag any animated
   property outside the cheap/sometimes lists.
5. **LCP** — the largest above-the-fold element (usually hero image or
   heading): image has explicit `width`/`height` (or `fill` with sized
   parent), uses `next/image`, has `priority` if above the fold; no
   render-blocking web fonts without `font-display: swap`; no client-side
   fetch gating the LCP element that could be server-rendered.
6. **Interaction latency** — expensive computation (sorting/filtering large
   lists, heavy derived state) recalculated on every render instead of
   memoized; missing `key` causing full remounts; large lists rendered
   without virtualization (flag if >200 rows without windowing).
7. **CLS** — async content (data, images, ads) reserves space before it
   loads (skeletons from `@core/design-system`, sized containers) — don't
   let content pop in and shift layout.

## Fix rules

- Fix safely: adding `next/image` sizing, removing unnecessary
  `"use client"`, memoizing an expensive computation, swapping a barrel
  import for a deep import, moving a `window` read into `useEffect`.
- Don't fix speculatively: don't add virtualization, code-splitting, or
  caching layers unless the audit found a concrete, measured problem —
  that's premature optimization the repo's build standards forbid.
- Prefer `@core/design-system` components (Skeleton, Spinner) over
  hand-rolled loading placeholders — they already reserve space correctly.
- After fixing, re-check the specific finding (re-read the diff, or use
  preview tools to confirm no layout shift) before reporting it resolved.

## Output format

```
Performance Review — <page>
Findings: N   → Fixed: N safe   → Flagged (needs judgment): M
<check>: <finding> → <fix applied, file:line> | <flagged: why not auto-fixed>
```
