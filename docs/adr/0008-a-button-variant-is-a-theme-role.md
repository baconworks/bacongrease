---
status: accepted
date: 2026-12-16
tags: [decision, tokens, components, accessibility]
---

# 0008 — A Button variant is a theme role, and some carry a meaning

## Context

The dogfooding app needed a button for an act that destroys something (Remove, Delete) and built it by hand in each place, in three different reds. `Button` had primary, secondary, tertiary and greyscale only. Each read the palette's compiled colours, so a theme switch did not reach it; the greyscale variant was pure black, invisible on a dark page. The gradients were compiled colours too, written a second time for the icon's SVG gradient.

The app's owner ruled (2026-12-15): keep primary, secondary and tertiary as the three brand families a tenant sets later; add danger, warning, success and info, which carry a meaning; greyscale is the neutral act (Cancel); every variant and every gradient follows the theme.

The status families' default shade (400) is 3.4–4.0:1 as text on a white page and under white text, below the 4.5:1 text needs (WCAG 1.4.3).

## Decision

- **A variant is a family's theme roles.** Each family has `--<family>`, `--<family>-hover` and `--<family>-contrast` in both themes (primary keeps `--accent` and `--link`, ADR-0007). The Button is one rule set; a variant only sets the six `--button-*` properties it reads (`setButtonColours`).
- **Variants:** `primary`, `secondary`, `tertiary` (brand), `greyscale` (the theme's text colour: the neutral act), `success`, `info`, `warning`, `danger` (meaning), and the Microsoft sign-in pair, which keeps Microsoft's own colours.
- **The light theme's status roles take the 500 shade**, which passes 4.5:1 as text and under white text; hover lightens to the 400. An outline or text button deepens toward the text colour on hover.
- **Gradients are theme roles**: six stops per family, `--gradient-<family>-1…6`, read by the CSS gradient and the icon's SVG gradient alike.

## Consequences

**Easy.** A destructive act is `variant="danger"`, the same red in every app and theme. A tenant's brand reaches every button by setting three tokens per family. The greyscale button shows on a dark page.

**Hard.** A new family needs its roles in both themes and its six gradient stops before the variant works. Text and outline hovers are a `color-mix` toward `--foreground`, so their contrast must be measured again whenever the text colour moves.

**Locked in.** A variant names a family, never a one-off colour: a button that needs a colour no family has needs a family first. A consumer whose build check reads the token source as text cannot see a role a loop writes; it has to read the compiled sheet (sales-platform #660).
