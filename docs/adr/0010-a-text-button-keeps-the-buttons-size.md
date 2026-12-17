---
status: accepted
date: 2026-12-16
tags: [decision, components]
---

# 0010 — A text button keeps the Button's size and a regular weight, and sits inline

Revises [ADR-0007](./0007-a-clickable-word-has-its-own-colour.md), whose text mode "takes the surrounding font".

## Context

The dogfooding app styles 158 words that act (Edit on a card head, Clear, Done, Remove) with its own mixin, every one at `--font-size-sm`, and wanted them on the `text` Button so one component draws them. ADR-0007's text mode took the surrounding font, so moved over as it stood most would have grown: Edit beside a card's heading to the card's body size. The base Button also inherits its weight, so the same Edit went medium inside a medium-weight row while the app sets every such word regular. ADR-0009 had just put every other Button's type at `--font-size-sm`. The Button is also `display: flex`, so a text button inside a line of text would break the line.

The app's owner ruled (2026-12-16) that the library's text button change rather than the app work around it. A word inside running prose that goes somewhere is a link (`.text-link`), not a Button.

## Decision

- **Text mode keeps the Button's own type** — `--font-size-sm` (ADR-0009) and `--font-weight-regular`, the font family inherited — rather than the surrounding font.
- **Text mode is `inline-flex`**, so it sits in a line without breaking it.
- Everything else ADR-0007 decided stands: no padding, no minimum width, no radius, `--link` for primary, disabled as `--muted`.

## Consequences

**Easy:** a word that acts is the same size and weight wherever it sits, as every other button is; the app can show all of them with one component.

**Hard:** a text button that should match a larger line (a heading) must be given its size or weight by its caller; nothing in the library does that now.

**Locked in:** every Button, text or not, reads its size from the scale; a size option (`small`) changes padding, not type.
