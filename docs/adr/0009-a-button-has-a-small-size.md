---
status: accepted
revised-by: 0012
date: 2026-12-16
tags: [decision, components, tokens]
---

# 0009 — A Button has a small size, and its type is on the scale

## Context

The dogfooding app had two weights for the act at the foot of a dialog: about 80 filled Buttons at the full size (39px tall with the outline) and about 13 hand-styled "quiet" buttons, 24px, square, wearing the browser's grey fill. Its owner ruled one footer for all of them, and on seeing it, that the act is filled, at a smaller size than the page's own buttons, with Cancel beside it in outline at the same size.

`Button` had one size. Its padding was a Sass value, and the outline style took its border out of that value, so a size could not change the padding without the outline growing back. The Button also set no font size: it took the browser's own button size (13.33px), the one piece of type on a page no token reached.

## Decision

- **A `small` style option.** Padding `--space-1` block and `--space-3` inline, a 1px border, `--radius-sm`. It combines with every variant and every other style option.
- **Padding and border width are custom properties** (`--button-padding-block`, `--button-padding-inline`, `--button-border-width`) set on the button and overridden by a size, so the outline style takes its border out of whichever padding the button has and a filled and an outline button of one size are one height.
- **The Button's type is `--font-size-sm`**, from the scale, at every size.

## Consequences

**Easy:** a dialog's Cancel and its act are one height whether filled or outline (25px in the app, measured); a size is three custom properties, so another is a short rule; the Button's type follows the scale with the rest of the page.

**Hard:** every existing Button's type moved from the browser's 13.33px to the scale's small size (12.58px in the app's typeface) — a visible change to every button at once, measured in the app at the same release; a size set from outside the component must set all three properties or the outline's arithmetic breaks.

**Locked in:** sizes are style options, not a separate `size` prop, so a size combines with the other options the same way they combine with each other; the outline keeps taking its border out of the padding (ADR-0008's buttons rely on it).
