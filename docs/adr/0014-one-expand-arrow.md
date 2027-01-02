---
status: accepted
date: 2027-01-01
tags: [decision, components]
---

# 0014 — One expand arrow

## Context

The dogfooding app wrote the arrow that shows or hides what is under a name (a group's rows, a section, a list of follow-ups) about thirty times. Each was `open ? <ChevronDown /> : <ChevronRight />` inside a button with a class of its own: about twenty classes for one look, the arrow at three sizes, one drawn with ▸ / ▾ as text, one turning a single chevron, and a screen reader told the state by some and not by others. Two put the arrow to the left of its name, against the app owner's standing rule that it goes on the right. The app owner agreed (2027-01-01) to one shared component, with the arrow turning rather than swapping and the small type's size.

## Decision

- **`ExpandButton`**, with `open` and `onToggle` (given the click, so a button inside a clickable row can keep the click from reaching the row). It sets `aria-expanded` itself.
- **With words** (`label` a node): the words and the arrow are one button, the arrow to the right, `--space-2` after them. It has none of a button's own look and takes the font, weight and colour of the line it sits in. That reset is inside `:where()`, which carries no weight, so a caller's class for the words' weight, colour or layout wins whichever stylesheet loads last.
- **`iconOnly`** (`label` a string, read by a screen reader): the small `IconButton`, after words that are not part of it. It is moved back by the icon button's own space step (`inset-inline-start`, not a margin, which a caller's gap would replace), so the arrow lands at the caller's gap from the words, as it does in the words form. In a line of text it rests on the words' middle (`vertical-align: middle`).
- **One arrow**: a right-pointing chevron at `--font-size-sm`, muted, darker on hover, turned 90° to point down when open (0.12s, none under reduced motion).

## Consequences

**Easy:** a show/hide arrow is one line, looks the same everywhere, and tells a screen reader whether it is open. Its size, colour and turn are set once. The app fails its build on an arrow written by hand.

**Hard:** every arrow changed size at once (most were `--font-size-xs`). A caller that styled its toggle's words by hand keeps only those words' rules; a hover colour on the words, where one was set, is gone (the arrow darkens instead).

**Locked in:** the arrow is always after its words. A control that wants it before them, or a second arrow style, is a change here, not a local override.
