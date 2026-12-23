---
status: accepted
date: 2026-12-22
tags: [decision, tokens, components]
---

# 0011 — A form control takes the type around it

## Context

Browsers give `button`, `input`, `select` and `textarea` their own font (Arial at 13.33px in Chrome) instead of the page's. Each component had to undo that for itself, and some never did: in the dogfooding app a "Filters" button and the account menu's initials showed in Arial beside Freight, and about 40 other controls carried it unseen or in a word nobody had compared.

`font: inherit` carries the line height too. The Button set its family, size and weight but no line height, so it drew at the font's own (`normal`). Measured across the app's 85 pages with the rule on, every Button grew 1.86px (25 to 26.86 for the small size ADR-0009 settled), because the page's 1.5 now reached it.

## Decision

- **The base resets controls to the text around them:** `button, input, select, textarea { font: inherit; }` in `_base.scss`. An element selector, so any class still overrides it.
- **The Button states `line-height: normal`**, the value it already drew at, so no Button changes height.
- **Colour is not reset.** Nothing measured needed it.

## Consequences

**Easy:** a new control is in the page's typeface with nothing written; a component sets only what differs.

**Hard:** a control that sets no size takes its parent's, which may be larger than the browser's 13.33px, and one with no fixed height grows with the page's line height. In the app two pickers grew 3px, and an icon-only button that is not a flex box gains the line's height around its icon.

**Locked in:** a component whose height depends on its line height must state it, as the Button now does.
