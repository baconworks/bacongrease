---
status: accepted
date: 2026-12-25
tags: [decision, tokens, components]
---

# 0012 — A button is one of the fields' two heights, with one border and one corner

Revises [0009](./0009-a-button-has-a-small-size.md): `small` no longer sets a border width or a corner of its own, and its height is a token, not padding.

## Context

A button's height came from its padding and its type, so a button beside a search box or a select was never quite the field's height, and the dogfooding app wrote its own buttons to match: "Filters" alone was styled by hand in four places. The regular Button had a 2px border and a 10px corner; the small one had 1px and the fields' corner. Side by side they read as two families.

The app's owner ruled (2026-12-23) that these are primitive components, that buttons share one height, that the border is the thin one, that corners are consistent, and that all of it is set in one place.

The three `--control-height-*` tokens existed at 32, 40 and 48px, and nothing read them.

## Decision

- **Two heights, read by every field and every button:** `--control-height-md` (32px: a toolbar, a dialog, a form on its own) and `--control-height-sm` (24px: a dense card or a table row). `--control-height-lg` is removed. The Button takes its height from them as a `min-block-size`, never from padding; `small` takes the lower one.
- **One border (1px) and one corner (`--radius-sm`)** on every Button, at both sizes.
- **A `control` style option:** a button that stands in a row of fields, with a field's border, corners and background, and a held-on look through `aria-pressed`.
- **`MenuButton`:** a `control` Button that opens a panel: an icon, the label, a count of what is chosen, a chevron. The caller owns the panel and passes the button's `ref` to `Dropdown`.
- **Button takes `children`** beside its label, for what a label and one icon cannot say.
- A `text` Button has no minimum height, so it still sits in a line of text (0010).

## Consequences

**Easy:** a row of fields and buttons lines up with nothing written; one token changes the height of all of them.

**Hard:** every existing Button changed size and lost its 2px border at once, in every consumer. A label that wraps makes its button taller than its neighbours.

**Locked in:** a button that needs a third height needs a token and a reason. `--control-height-lg` is gone, so a consumer reading it gets nothing.
