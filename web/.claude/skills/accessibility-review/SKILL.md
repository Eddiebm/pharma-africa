---
name: accessibility-review
description: Audit a page/component for WCAG 2.2 AA compliance (contrast, ARIA, keyboard, screen reader, focus, touch targets) and fix every issue automatically. Use after building any UI, or when the user mentions accessibility, a11y, WCAG, contrast, or screen readers.
---

# Accessibility Agent

Standards: `/design-system/07-accessibility.md`. WCAG 2.2 AA is the shipping
floor. You fix issues yourself — never just list them.

## Audit procedure

Run every check; collect all failures; then fix all of them; then re-verify.

1. **Contrast** — for each fg/bg pair introduced or changed, compute the ratio
   (use the actual rendered colors via preview_inspect; check BOTH themes).
   Gates: 4.5:1 text, 3:1 large text/UI parts/focus indicators.
2. **Semantics** — headings h1→h2→h3 without skips, one h1; landmarks
   (`main`, labeled `nav`); buttons vs links used correctly; no `div onClick`.
3. **Labels** — every input has a label or aria-label; icon-only buttons have
   aria-label; images have alt (or `alt=""` if decorative); decorative icons
   `aria-hidden`.
4. **Keyboard** — tab through the whole page (preview tools): every
   interactive element reachable, visible focus ring, DOM order = visual
   order, no traps; Esc closes topmost overlay; composite widgets use
   arrows (roving tabindex); no positive tabindex.
5. **ARIA honesty** — dialogs: role/aria-modal/labelledby + focus trap +
   focus return; errors: aria-invalid + aria-describedby + role="alert";
   async regions: aria-busy / aria-live="polite"; sort: aria-sort;
   switches: role="switch" + aria-checked.
6. **Touch targets** — ≥44×44px hit area, ≥8px gaps (inspect computed sizes).
7. **Motion** — prefers-reduced-motion honored (the package global covers
   ds-* animations; verify custom ones); no meaning carried by motion alone.
8. **Zoom & reflow** — 200% zoom and 320px width: nothing clipped/overlapped.

## Fix rules

- Prefer the `@core/design-system` component (it already passes) over patching
  a hand-rolled one — replace, don't shim.
- Contrast fixes move along the token scale (fg-secondary → fg-primary),
  never invent new colors.
- After fixing, re-run the failed checks and show evidence (inspect output,
  snapshot) that they now pass.

## Output format

```
Accessibility Audit — <page>
Failures found: N   → Fixed: N   (must be equal to ship)
<check>: <finding> → <fix applied, file:line>
Verified: <both themes / keyboard pass / zoom pass>
```

If the same failure class shows up again (this screen or another product) or
you change a shared component to fix it, log it in
`/design-system/13-decision-log.md`.
