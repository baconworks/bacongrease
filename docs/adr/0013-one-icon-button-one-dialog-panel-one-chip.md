---
status: accepted
date: 2027-01-01
tags: [decision, components]
---

# 0013 — One icon button, one dialog panel, one chip, and a menu that opens under its button

## Context

The dogfooding app wrote the same four things by hand, again and again, each a little different:

- **The ✕.** Fifteen dialogs drew their own close button, at two paddings; about thirty more ✕s cleared a field or removed a row, in three icon sizes, square and circular.
- **The dialog's box.** `Modal` gave a backdrop and a centred slot, so each dialog drew its own panel, heading and ✕ — three copies of the panel in the app alone.
- **The chip.** A chosen name with a ✕ beside it was written twelve times, at four paddings, two type sizes and three corners; the pills pressed to pick (a contact group, a type of material) were three more, each its own.
- **The menu's position.** `Dropdown` set its left but never its top, so an open menu sat where the page put it: under its button when the button's wrapper was a block, over it when the wrapper laid its children out in a row.

The app's owner ruled (2027-01-01) that shared components belong here, with no hand-rolled styles left behind; that the sizes come from the scale, not typed numbers; and that there is one chip component, with removing and picking as options rather than two components whose looks would drift apart.

## Decision

- **`IconButton`** — a button that is one icon and no words, with a `label` for screen readers. Square: `--control-height-sm` with an icon at `--font-size-base`, or with `small` the icon at `--font-size-sm` and `--space-1` around it. Muted until pointed at; `variant="danger"` turns red on hover for a ✕ that takes something away.
- **`Modal` takes `heading`.** Given one, it draws the panel (44rem, the page's background, one border, the large corner, at most 92vh with its own scroll), the heading and a ✕ that closes. A dialog sets only its own width, on `.modal_panel`.
- **`Modal` focuses its panel once it has appeared**, unless a field inside took focus — its children are portaled a render late, so a caller's own focus effect finds nothing.
- **`Chip`** — a name as a small box, at the smaller fields' height, border and corner. `onRemove` and `removeLabel` give it a ✕ (`removeVariant="greyscale"` for a ✕ that clears a picked value); `onClick` makes it a button pressed to pick, and `selected` shows it picked (aria-pressed; the accent's border, tint and words). It is sized to its name.
- **`MenuButton` takes `small`**, the smaller fields' height, to stand in a row of chips.
- **`Dropdown` sets its own top** from its trigger's bottom when it opens downwards. Opening upwards is unchanged and unused.

## Consequences

**Easy:** a ✕, a dialog, a chip or a menu is written once and looks the same everywhere; changing a size is one token. The app fails its build on a ✕ or a chip written by hand, and on anything but `MenuButton` that opens a menu.

**Hard:** every consumer's dialogs, chips and ✕s changed look at once; a dialog that drew no ✕ now has one. A chip pressed to pick can no longer carry a ✕ (a button cannot hold a button), so a chip is one or the other.

**Locked in:** `Modal`'s `heading` is the one dialog frame; a dialog wanting a different heading layout is a change here, not a local override. A `Dropdown` caller that relied on its static place to sit somewhere other than under the trigger now opens under it.
