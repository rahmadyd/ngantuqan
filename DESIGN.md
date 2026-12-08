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

A Swiss poster, not a brochure: white paper, black hairlines, one orange, tight
flush-left type, and photographs that behave like editorial plates rather than
decorative cards. The studio's own work is the only ornament allowed.

What the identity is not: warm craft paper, rounded friendly display type,
hand-drawn texture, illustration as decoration, or a dark interface.

## Palette

Seven values. Two of them are neutral steps that exist only to separate blocks.

| Token | Value | Job |
|---|---|---|
| `--background` | `#FFFFFF` | The page. White, always. |
| `--surface` | `#FFFFFF` | Cards and panels on white. |
| `--surface-sunken` | `#F2F0EB` | Warm plate: image blocks, alternating bands. |
| `--border` | `#E3E0DA` | Internal hairline, never for text. |
| `--border-strong` | `#111111` | Structural hairline: card edges, section rules. |
| `--text` | `#111111` | All text and the default action fill. |
| `--muted` | `#4D4D4D` | Secondary prose. |
| `--muted-foreground` | `#6B6B6B` | Captions, metadata, small print. |
| `--accent` | `#E85002` | The one orange. Fills and large type only. |
| `--accent-ink` | `#C43E00` | The orange when it carries small text. |
| `--on-primary` | `#FFFFFF` | Label on a black fill. |

Two colours do the work: black and orange. White, plate, and the two greys are
structure, not colour.

### Contrast, measured

Computed against the hex values, not estimated. `scripts/check-contrast.mjs`
reproduces every row.

| Pair | Ratio | Use |
|---|---|---|
| ink `#111111` on white | 18.88:1 | body, headings, any size |
| white on ink `#111111` | 18.88:1 | primary button label |
| ink on plate `#F2F0EB` | 16.58:1 | body on a plate |
| muted `#4D4D4D` on white | 8.45:1 | secondary prose |
| muted `#4D4D4D` on plate | 7.42:1 | secondary prose on a plate |
| muted-foreground `#6B6B6B` on white | 5.33:1 | captions at 12px and up |
| muted-foreground `#6B6B6B` on plate | 4.68:1 | captions on a plate |
| ink on orange `#E85002` | 5.02:1 | accent button label |
| accent-ink `#C43E00` on white | 5.20:1 | links and small orange text |
| accent-ink `#C43E00` on plate | 4.57:1 | links on a plate |
| accent `#E85002` on ink | 5.02:1 | orange on a dark band |
| accent `#E85002` on white | 3.76:1 | **large text only, 24px and up** |
| accent `#E85002` on plate | 3.30:1 | **large text only, 24px and up** |
| white on accent `#E85002` | 3.76:1 | **forbidden at any text size** |

The rule that follows: orange never carries white text, and never carries small
text on a light surface. Orange is a fill, a rule, a number, or a headline.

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
The number is the identity motif: it repeats in every section and on every work
card, and it is the one decorative element the system allows.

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

**Cards.** 1px `--border-strong`, 4px radius, no shadow, image flush to the top
and side edges, 20px content padding. Hover moves the border to `--accent` and
extends the label rule from 24px to 40px. That is the only hover on a card.

**Buttons.** Height 44px, 4px radius, no shadow, DM Sans 14px medium. Three
variants only:

- **Primary:** black fill, white label, `--accent` on hover.
- **Accent:** orange fill, black label. One per page, at the page's main action.
- **Outline:** 1px ink border, ink label, ink fill on hover.

**Inputs.** 44px, 1px `--border-strong`, 4px radius, white fill, orange focus
ring. One search field component for the whole site.

**Radius.** 4px for every rectangle. 9999px only for things that are genuinely
circular: the wordmark dot, avatars, the cart count, and status dots. A badge is
a rectangle.

**Shadow.** None. Separation comes from a hairline and from the plate tone.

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

## Decisions, one line each

- **White, not cream.** Warm paper plus a rounded display face reads as craft
  packaging; white plus a grotesque reads as a printed page.
- **One orange.** Two colours make an accent a signal. Five made it wallpaper.
- **Black as the default action, orange as the single accent.** The brand colour
  exists to mark one moment per screen, so it cannot also be the house button.
- **Hairline instead of shadow.** Shadow implies elevation, and nothing on a
  printed page floats.
- **4px radius everywhere.** Four different corners per card read as misalignment
  at this scale, not as craft.
- **A numbered rail in every section.** It gives the uniform grid a rhythm
  without adding decoration.
- **Space Grotesk confined to display sizes.** The character is the point at
  40px and a liability at 14px.
- **No dark mode.** The identity is a white sheet of paper. A dark variant would
  be a different identity, not the same one at night.
