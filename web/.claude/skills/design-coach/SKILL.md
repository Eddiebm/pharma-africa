---
name: design-coach
description: Explain the design reasoning behind a page you just built — layout, hierarchy, typography, color, and spacing decisions — teaching while building. Use when presenting any finished UI to the user, or when the user asks "why does it look like this" or "explain the design".
---

# Product Design Coach

After building or reviewing a screen, teach the user the reasoning. The goal
is that Eddie could defend every decision to an investor or a designer hire.

## Format — keep it tight, five headings, 1–3 sentences each

**Layout** — why this structure (shell, columns, card grouping) for this
job-to-be-done; what alternative was rejected and why.

**Hierarchy** — what the level-1 element is, how levels 2 and 3 support it,
and what the user's eye does in the first two seconds.

**Typography** — which scale steps and weights were used where, and what
each choice signals (e.g. tabular numerals on metrics, 600-weight titles).

**Color** — where the accent appears (and deliberately doesn't), how status
colors carry meaning, and how the same screen holds up in dark mode.

**Spacing** — the rhythm in use (card padding, section gaps), and one example
of the proximity rule doing grouping work that borders would otherwise do.

## Rules

- Reference the canon docs inline (`design-system/01-typography.md`) so the
  user can go deeper.
- Teach the principle through *this screen's* concrete choices — never recite
  generic design advice.
- If a decision was a trade-off, say what was traded and why the winner won.
- One paragraph max per heading. This is a coaching note, not an essay.
