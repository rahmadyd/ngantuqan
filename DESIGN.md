# DESIGN.md: ngantuqan

Direction for the public site. This is the source of truth for identity, palette,
typography, composition, and motion. The filter that keeps the result honest is
`.continue/rules/00-antislop.md`.

**Design Read:** a studio site for small teams, in a Swiss International Style
visual language with an editorial collage treatment for imagery.
Dial **ENERGY 2 / RHYTHM 2 / MOTION 1**.

Dial reasons, one line each:

- **ENERGY 2.** Swiss discipline holds the grid, so the page stays quiet. The
  orange and the display type supply the one moment of volume. ENERGY 3 was the
  old direction, and it is what produced a decorated page with no hierarchy.
- **RHYTHM 2.** The section order and the asymmetric grids stay. A single rail
  and a numbered label run through every section, so the rhythm is consistent
  with deliberate breaks rather than uniform.
- **MOTION 1.** Hover and state changes only. No scroll reveal, no parallax, no
  scale, no float. Motion here would compete with the type.

## Identity

Keep the dark theme in `src/app/globals.css`. Its tokens define the palette.
Use warm orange for actions and focus, off-white for headings and body copy,
and dark surfaces to frame the illustrator's work.

## Palette

| Token | Value | Use |
|---|---|---|
| --bg | #0A0A0A | Page background |
| --surface | #161616 | Cards and panels |
| --surface-raised | #1C1C1C | Raised panels |
| --border | #2A2A2A | Dividers |
| --border-strong | #5F5F5F | Structural edges |
| --text | #E8E8E8 | Main text |
| --text-muted | #9CA3AF | Secondary text |
| --accent | #E85D04 | Actions, links and focus |
| --on-accent | #000000 | Text on orange |

Run `node scripts/check-contrast.mjs` after changing tokens. Keep labels on
orange black and reserve --text-subtle for decoration.

## Typography

Two faces, strict roles. They are not interchangeable.

**Space Grotesk, display and figures.** Every heading from `h1` to `h6`, section
numbers, prices, statistics, pull quotes, and the wordmark. Tracking `-0.02em`
from 28 to 40px, `-0.035em` above 48px. Weights 500 and 600 only, because the
bold cuts are heavy at poster size.

**DM Sans, everything you read.** Body at 16px with 1.6 line height, UI labels at
14px, captions at 12px, form fields, and buttons. Never a heading, because a
geometric sans loses its voice at display size and the two faces would start
competing.

Why these two: Space Grotesk carries the one piece of character the identity
allows, so it is confined to sizes where character is the point. DM Sans is
neutral enough to disappear underneath it. The hierarchy comes from size and
tracking, not from two competing voices.

### Scale

`12 / 14 / 16 / 20 / 28 / 40 / 64`, and a single `clamp` for the hero. No other
sizes. Numbers use `tabular-nums` wherever they line up in a column.

### Section label

Replaces the old eyebrow. One line, three parts:

```
01  /  Selected Work
```

The number is Space Grotesk 12px with tabular figures, the slash is muted, the
label is DM Sans 12px medium in sentence case with `0.02em` tracking. An orange
rule 24px long and 2px thick sits beside it. No uppercase. No wide tracking.
The number repeats on section labels and work cards. Finish the orange rule
with a short perpendicular stroke.

### Hero detail

A static set of fine orange loops occupies the open space beside the hero.
Below 1024px, use five loops in a 48px mark beside the opening label. Keep
it out of the document flow and hidden from assistive technology.
Use a cropped version in the upper right of the Work, Services, Shop, About,
Contact and Checkout headers. Repeat the short orange tick on label rules.

## Grid and composition

Twelve columns, 1320px max, gutters 24px, page padding 20 / 40 / 48 / 64.
Content is flush left. Nothing is centred except a single closing call to action.

Every section is a rail plus a body: the label and number occupy columns 1 to 3,
the title and the content occupy columns 4 to 12. On mobile the rail stacks
above the title. Section actions live inside the body column as a text link, not
as a pill pinned to the right edge.

Vertical rhythm: `py-20` on mobile, `py-28` from `md`. One dense band is allowed
in the closing call to action.

## Components

Follow the shared button, link, card and input components. Keep the 4px
corner radius, visible keyboard focus and existing spacing. Outline buttons
use light text and borders on dark surfaces. Use the existing CSS shadows
only where they help distinguish overlapping surfaces.

## Imagery

Photography and artwork behave as editorial plates. A plate may bleed past its
column by 24px and may sit at a different scale from its neighbour, but its
edges snap to a grid line. Two plates may overlap by 40px. Nothing floats, and
nothing is rotated.

Placeholders are typographic plates: the plate tone, the item number in Space
Grotesk, the title, and a visible "Demo content" label. A placeholder never
imitates a photograph.

## Motion

150ms, colour and border only, `ease-out`. Links underline and move their offset.
The section rule extends. No transform, no scale, no opacity fade on scroll.
Everything stops under `prefers-reduced-motion`.

### Logo and favicon

The orange lowercase n ends in a split pen nib. Pair it with the Space Grotesk wordmark and its orange dot. Use the dark-background logo on the site and the light-background version on paper. Keep the nib alone for browser tabs. Artwork lives in public/images/brand, with the tab icons in public.
