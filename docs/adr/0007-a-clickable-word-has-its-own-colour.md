---
status: accepted
revised-by: 0010
date: 2026-12-15
tags: [decision, tokens, components, accessibility]
---

# 0007 — A clickable word has its own colour, and the text button is one

## Context

The sales platform (the library's dogfooding app) set its type to Bringhurst's rules, which drop the underline from a link: colour alone says a word can be clicked (its ADR-0584). Its owner asked that the colour be made to comply with WCAG rather than keeping an underline.

Colour alone has to pass two tests: 4.5:1 against the page (1.4.3) and 3:1 against the text around it (1.4.1). `--accent` fails both ways. It is 3.93:1 on white in the light theme, and 1.86:1 against `--foreground` in the dark one, too close to the text it sits in.

The `text` style of `Button` read the palette's compiled primary colour, so it ignored a theme switch. It also kept the button's padding and minimum width, so a text button could not sit in a line of text the way a word does.

## Decision

- **`--link` / `--link-hover`**, semantic tokens per theme, colour every clickable word. Light uses `--color-primary-400` (4.64:1 on white, 4.12:1 against the text), darkening to `-500` on hover. Dark uses a stated `oklch(62% 0.15 243)` (5.33:1 on the background, 4.59:1 on a surface, 3.20:1 against the text), because no step of the primary scale passes both tests there; hover lightens to `-300`. `--accent` keeps its job for filled buttons and selected states.
- **`.text-link`** and **`Button` with `styleOptions={ [ 'text' ] }` and `variant="primary"`** read `--link`. Text mode drops the padding, the minimum width and the radius, takes the surrounding font, and shows disabled as `--muted` rather than faded.

## Consequences

**Easy.** A link, a text action and a text button are the same colour in either theme, and that colour passes WCAG without an underline.

**Hard.** The dark link band is narrow (about L 62–64%): a darker card surface or a lighter body text pushes it out, and both contrast tests have to be measured again. The secondary and tertiary text buttons still read the palette; they move to tokens on intake (ADR-0003).

**Locked in.** Text mode has no padding: a caller wanting a bigger target gives the button its own padding.
