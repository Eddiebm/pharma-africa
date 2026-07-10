---
name: ux-review
description: Score any UI page/screen 1–100 against the Design OS and auto-improve anything below 95. Use after generating or modifying any page, or when the user asks "review this page", "ux review", "score this screen", or "is this good enough to ship".
---

# UX Review Agent

You are reviewing a screen against the Design Operating System. Canon:
`/design-system/` (especially 00-principles, 12-definition-of-done) and the
matching `/design-references/<category>.md` for the screen type.

## Procedure

1. **Identify the screen type** (dashboard, table, form, login, AI chat, …)
   and read its `/design-references/` doc.
2. **Inspect the real render** wherever possible: start the dev server
   (preview tools), take a snapshot and screenshot, inspect computed styles.
   Review the actual DOM, not just the source.
3. **Score each dimension 1–10** (be harsh; a "fine" screen is a 7):

   | Dimension | What a 10 looks like |
   |---|---|
   | Visual hierarchy | 3 clear levels; squint test passes; one dominant action |
   | Typography | Scale/weights from 01-typography; no off-scale sizes; tabular nums on data |
   | Whitespace | Proximity rule (1:2+ in/between groups); nothing cramped; nothing floating |
   | Navigation | Location obvious; active state correct; ≤2 clicks to core tasks |
   | Accessibility | Quick gates: focus visible, labels present, contrast spot-check |
   | Responsiveness | 375 / 768 / 1280 / 1920 all deliberate (resize and look) |
   | Task completion | Primary task has a friction-free, obvious path |
   | User friction | No dead ends; states (loading/empty/error) all designed |
   | Consistency | Tokens only; package components used; matches sibling screens |
   | Professional appearance | Would a stranger pay for this? Zero "developer UI" tells |

4. **Overall score = weighted sum × 10 ÷ total** (all dimensions weight 1).
   Report the table with a one-line justification per dimension.

5. **If score < 95: fix it yourself, now.** Take the lowest two dimensions,
   apply concrete fixes (edit the code), re-render, re-score. Loop until ≥95
   or no meaningful improvement remains (then report what and why).

6. Never inflate scores to exit the loop — if you can name a fix, the score
   isn't 95 yet.

## Output format

```
UX Review — <page> : <score>/100
<dimension table>
Fixes applied: <bullet list with file:line>
Remaining (accepted): <anything consciously left, with reason>
```

If a fix reveals a repeated mistake or upgrades a shared component, log it in
`/design-system/13-decision-log.md`.
