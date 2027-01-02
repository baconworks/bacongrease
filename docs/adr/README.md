---
status: active
date: 2026-07-15
tags: [meta, process, decision]
---

# Architecture Decision Records

Flat, numbered records of architecturally significant decisions. One file per
decision: `NNNN-slug.md` (e.g. `0001-css-custom-property-tokens.md`).

## When to write one

An ADR captures a decision that's costly to reverse or shapes the codebase —
not every choice. **An ADR ships in the same PR as the code it decides.** Don't
batch-write ADRs for unforced or past decisions; settled history that predates
this practice stays as prose in [`CLAUDE.md`](../../CLAUDE.md), not backfilled
here.

## Format (Nygard)

- **Context** — the forces at play; why a decision is needed.
- **Decision** — what we're doing, stated plainly.
- **Consequences** — split three ways, and *write the downsides honestly*:
  - *makes easy* — what this unlocks
  - *makes hard* — what it costs or forecloses
  - *locked into* — what's now expensive to undo

## Rules

- **Immutable.** Don't edit a decision away — supersede it with a new ADR and set
  the old one's `status: superseded-by-NNNN`. History stays legible.
- **Solo repo ⇒ no `proposed` status.** A recorded ADR is `accepted`.
- Add a one-line [Y-statement](https://medium.com/olzzio/y-statements-10eb07b5a177)
  to the index below when you add an ADR — *"In the context of X, facing Y, we
  chose Z, to achieve W, accepting that V."*

## Template

```markdown
---
status: accepted
date: YYYY-MM-DD
tags: [decision]
---

# NNNN — Title

## Context
...

## Decision
...

## Consequences
**Makes easy:** ...
**Makes hard:** ...
**Locked into:** ...
```

## Index

- [`0001`](./0001-yarn4-node20-toolchain.md) — In the context of aligning the
  repo with Carter's default tooling and fixing a Node-19 ESM build failure, we
  chose **Yarn 4 (node-modules linker) + a Node ≥ 20.19 floor**, to get a
  consistent, supported toolchain, accepting a documented fresh-machine
  prerequisite and a hard Node-version lower bound.
- [`0002`](./0002-preserve-use-client-directives.md) — In the context of the Vite
  bundle stripping per-component `'use client'` so the barrel couldn't import into
  Next.js Server Components, facing a blanket-banner fix that would trap pure utils
  behind a client boundary, we chose **`preserveModules` + `rollup-preserve-directives`
  (per-module directives, per-format output array)**, to make components client
  boundaries while `cleanClasses` stays server-safe, accepting a per-module `dist/`
  and a build that must keep the two-format output array.
- [`0003`](./0003-design-tokens-css-custom-properties.md) — In the context of a
  compile-time-only SCSS system that couldn't theme at runtime or let a consumer
  override anything, facing a real app (`sales-platform/web`) that needed both, we
  chose a **two-tier CSS-custom-property token layer** (palette primitives → semantic
  roles) emitted from the SCSS, in **OKLCH**, with full scales (golden-ratio type, 4px
  spacing, elevation, z-index, motion) and light/dark via `prefers-color-scheme` +
  `[data-theme]`, to get runtime theming and per-layer overrides, accepting more
  indirection than `getColor()`, seed system-colour ramps that still need Leonardo
  contrast verification, and an incremental per-component migration to the tokens.
- [`0004`](./0004-link-polymorphic-a11y-contract.md) — In the context of `Link`'s first
  real consumer (`sales-platform/web`), facing an audit that found a consumer `aria-label`
  silently dropped on same-frame links, no `ref` forwarding (against our own React-19
  convention), and a required `title` forcing redundant tooltips, we chose to keep `Link`
  **polymorphic (`as`)** and fix the contract — **consumer `aria-label` wins** (the
  target-change label is only a fallback), **forward `ref`** (`ComponentPropsWithRef`), make
  **`title` optional**, and stop emitting `target="_self"` — to make it correct and
  dogfoodable, accepting only a backward-compatible widening of `title`.
- [`0005`](./0005-dropdown-clamps-to-the-viewport.md) — In the context of `Dropdown`
  promising to shift to a screen edge rather than overflow it, facing a consumer
  (`sales-platform`'s deal Actions menu) whose menu ran off the right anyway, we found it
  measured the edge from its **offsetParent** rather than the viewport — the two agree only
  when that ancestor spans the screen, as it did for the one consumer it was proven against,
  and a snug positioned wrapper inverts the arithmetic into a silent `left: 0`. We chose to
  **clamp to the viewport** (`documentElement.clientWidth`, so a scrollbar is excluded) and
  convert into offsetParent coordinates only to write `left`, and to **clamp the caret** a
  caret's width in from either end — to let a consumer wrap a trigger however it likes,
  accepting that a dropdown inside a scrolling container is now clamped to the screen rather
  than that container (which wants a portal, not a different clamp) and that `overflow: hidden`
  on an ancestor still clips. Removes the warning `account-menu.styles.scss` had to carry.
- [`0006`](./0006-the-backdrop-is-a-node-not-everything-outside-the-panel.md) — In the
  context of `Modal` closing on a backdrop click, facing a consumer
  (`sales-platform`'s contact pickers) whose dialog closed underneath the option being
  chosen, we found the backdrop test was **`!panel.contains(target)`** — *not the panel*,
  which is a larger set than *the backdrop*: a dropdown portaled to `<body>` to escape the
  panel's clipping is a React child of the modal (so its events bubble to these handlers)
  while sitting outside the panel in the DOM, and so read as a backdrop press. We chose
  **`event.target === event.currentTarget`** on both the press and the release — the
  backdrop is a NODE — to make any portaled control usable inside a dialog without the
  Modal knowing it portals, accepting that this relies on the menu being rendered inside
  the modal's React tree, that the root element is now locked in as the backdrop, and that
  the package has no test runner to guard it. Drops `modalRef`; keeps the drag-select
  protection unchanged.
- **[0007 — A clickable word has its own colour, and the text button is one](./0007-a-clickable-word-has-its-own-colour.md):**
  In the context of the dogfooding app dropping link underlines for colour (Bringhurst), facing `--accent`
  failing WCAG 1.4.3 on white and 1.4.1 against dark-theme text, and a `text` Button that ignored the
  theme and carried button padding, we decided on `--link`/`--link-hover` tokens per theme, measured to
  pass both, and a text mode with no padding that reads them, to achieve one theme-aware clickable-word
  colour, accepting a narrow dark-theme band that must be measured again whenever the surface or text moves.
- **[0008 — A Button variant is a theme role, and some carry a meaning](./0008-a-button-variant-is-a-theme-role.md):**
  In the context of a destructive button hand-built in three reds by the dogfooding app, and Button variants that read
  compiled colours a theme could not reach, facing status shades that fail 4.5:1 as text, we decided that every variant
  is a family's theme roles (brand: primary, secondary, tertiary; neutral: greyscale; meaning: success, info, warning,
  danger) with gradients as theme stops and the light status roles on the 500 shade, to achieve one theme-aware set of
  buttons, accepting that a new family needs its roles in both themes before it works.
- **[0009 — A Button has a small size, and its type is on the scale](./0009-a-button-has-a-small-size.md):**
  In the context of a dogfooding app with two footer weights (filled at full size and a hand-styled quiet button), facing
  a Button with one size whose outline took its border out of a Sass padding and whose type was the browser's, we decided
  on a `small` style option with padding and border width as custom properties and the type at `--font-size-sm`, to
  achieve one footer height filled or outline, accepting that every Button's type moved to the scale at once.
- **[0010 — A text button keeps the Button's size and a regular weight, and sits inline](./0010-a-text-button-keeps-the-buttons-size.md):**
  Revises 0007. In the context of a dogfooding app moving 158 words that act onto the `text` Button, facing a text mode
  that took the surrounding font and a Button that broke a line of text, we decided that text mode keeps the Button's
  `--font-size-sm`, takes the regular weight and is `inline-flex`, to achieve one size and weight for every word that
  acts wherever it sits, accepting that a text button matching a larger line is given its size by its caller.
- **[0011 — A form control takes the type around it](./0011-a-control-takes-the-type-around-it.md):**
  In the context of browsers setting form controls in Arial at 13.33px, facing components that never undid it and a Button
  that stated no line height, we decided on `font: inherit` for controls in the base and `line-height: normal` on the
  Button, to achieve one typeface on a page with nothing written per control and no Button changing height, accepting
  that a control stating no size or height takes its parent's.
- **[0012 — A button is one of the fields' two heights, with one border and one corner](./0012-a-button-is-one-of-the-fields-two-heights.md):**
  Revises 0009. In the context of buttons standing beside search boxes and selects, facing heights that came from padding
  and an app styling its own to match, we decided on two control-height tokens read by fields and buttons alike, one 1px
  border, one corner, a `control` style and a `MenuButton`, to achieve rows that line up from one setting, accepting that
  every existing Button changed size at once.
- **[0013 — One icon button, one dialog panel, one chip, and a menu that opens under its button](./0013-one-icon-button-one-dialog-panel-one-chip.md):**
  In the context of an app drawing its own ✕s, dialog panels, chips and menu positions, facing dozens of near-copies that
  drifted, we decided on `IconButton`, a `heading` on `Modal` that brings the panel, the heading, the ✕ and focus, one `Chip`
  that removes or is pressed to pick, a `small` `MenuButton`, and a `Dropdown` that sets its own top, to achieve one look for
  each from one place, accepting that every consumer changed look at once and a chip is either removable or pressable.
- **[0014 — One expand arrow](./0014-one-expand-arrow.md):**
  In the context of an app writing the show/hide arrow by hand about thirty times, facing twenty classes, three sizes and
  arrows on either side of their names, we decided on `ExpandButton` — the words and the arrow as one button, or `iconOnly`
  after the words — with one right-pointing chevron that turns down when open, to achieve one look and one accessible state
  from one setting, accepting that every arrow changed size at once.
