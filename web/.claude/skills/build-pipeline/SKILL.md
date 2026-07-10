---
name: build-pipeline
description: The mandatory workflow for building any feature or screen in a Design-OS product — plan UX, reuse components, build, then run the full review loop before calling it done. Use whenever the user asks to build, add, or ship a feature, page, or screen (not for one-line fixes or non-UI work).
---

# Build Pipeline

This is the Design OS build contract. Every feature follows these ten steps,
in order. Never skip a step unless the user explicitly says to (e.g. "skip
the review loop, just get it working for now").

## The ten steps

1. **Plan the UX.** Identify the screen type and read the matching
   `/design-references/<category>.md` doc plus `/design-system/00-principles.md`
   before writing code. Decide the primary action and the states (loading,
   empty, error, success) up front — not as an afterthought.
2. **Select existing reusable components.** Grep
   `packages/design-system/src/components/` before building anything.
   Never hand-roll a button, dialog, table, form, toast, card, or nav that
   `@core/design-system` already provides. If something is missing, add it
   to the package (see `11-component-philosophy.md`), not the app.
3. **Build the feature.** Tokens only — no raw hex, no off-scale spacing/px.
   Edge runtime + security rules from the repo's `CLAUDE.md` apply.
4. **Review the design** — run `ux-review`. Fix until ≥95.
5. **Review accessibility** — run `accessibility-review`. Fix all failures
   (failures found must equal failures fixed).
6. **Review performance** — run `perf-review`. Fix what's safe, flag what
   needs judgment.
7. **Review mobile responsiveness** — run `mobile-review` (375/768/1280/1920,
   plus 320px no-scroll check).
8. **Review consistency with the Design Platform** — run `design-critic`.
   Iterate until no meaningful improvements remain.
9. **Improve until production quality** — apply the Definition of Done
   (`12-definition-of-done.md`) as the final gate: all nine gates pass, not
   just "it works."
10. **Document any reusable improvement** — if a new pattern, component
    upgrade, or UX lesson came out of this build, record it via the
    `13-decision-log.md` mechanism (see that doc) so every other product
    inherits it.

## When to shortcut

- Pure logic/backend changes with no rendered UI: skip straight to normal
  engineering — this pipeline is for anything a user will look at.
- User explicitly says "quick and dirty" / "just make it work" / "skip
  review": build steps 1–3 only, and say so plainly when reporting back
  ("review loop skipped per your request").
- Trivial copy/content edits to an already-reviewed screen: no need to
  re-run the full loop; spot-check the specific change instead.

## Output format

Report each step's outcome, not just the final result — the user should see
that the loop actually ran:

```
Build: <feature>
1. UX plan: <one line — screen type, primary action, reference doc used>
2. Components reused: <list> | Added to package: <list, if any>
3. Built: <files touched>
4. UX review: <score>/100
5. Accessibility: <N found → N fixed>
6. Performance: <N found → N fixed, M flagged>
7. Mobile: <pass/fail per breakpoint>
8. Design critic: <no meaningful improvements remain | improvements applied>
9. DoD: <9/9 gates | gates not met + why>
10. Documented: <decision log entry, if any>
```
