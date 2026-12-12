---
name: William Castaño — Portfolio
description: A career drawn as a set of technical sheets: ink ground, aquamarine linework, gold annotation.
colors:
  ink: "#0B0F17"
  sheet: "#0E1622"
  sheet-deep: "#0A1019"
  paper: "#F4F1EA"
  muted: "#A6B0BC"
  faint: "#7C8794"
  aquamarine: "#2DD4BF"
  gold: "#C9A75D"
  gold-light: "#E2C88A"
typography:
  display:
    fontFamily: "Montserrat, Roboto, Arial, sans-serif"
    fontSize: "clamp(3.25rem, 1.6rem + 7vw, 7rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  sheet-title:
    fontFamily: "Montserrat, Roboto, Arial, sans-serif"
    fontSize: "clamp(2rem, 1.3rem + 2.6vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  heading:
    fontFamily: "Montserrat, Roboto, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Montserrat, Roboto, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Montserrat, Roboto, Arial, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    letterSpacing: "0.16em"
rounded:
  sheet: "2px"
spacing:
  section: "112px"
  section-mobile: "80px"
  gutter: "40px"
  cell: "16px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "15px 26px"
  button-primary-hover:
    backgroundColor: "{colors.gold-light}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.sheet}"
    padding: "15px 26px"
  button-secondary-hover:
    textColor: "{colors.aquamarine}"
  tag:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.muted}"
    rounded: "{rounded.sheet}"
    padding: "5px 10px"
  panel:
    backgroundColor: "{colors.sheet}"
    rounded: "{rounded.sheet}"
---

# Design System: William Castaño — Portfolio

## Overview

**Plano técnico.** The portfolio is a drawing set for a career. Each section is a sheet: a hairline frame, an optional 48px grid, dimension lines and title blocks (cajetín) that hold facts as labelled cells. It proves an architect who documents and ships, and refuses the dark developer-portfolio default of glass cards, glow hovers, light blobs and gradient names.

Key characteristics:
- Aquamarine is linework and identity (frames, rules, the surname, company names); gold is annotation ink (labels, dimension figures, the one solid primary action per region).
- Facts live in labelled cells, never in floating stat cards.
- Square 2px corners everywhere; elevation comes from lines, not shadows.

## Colors

### Primary
- **Aquamarine** (`aquamarine`): linework at 6–28% alpha (`--line-faint`, `--line-soft`, `--line`), the surname in the hero, company and institution names.
- **Gold** (`gold`, `gold-light`): field labels, dimension figures, bullet ticks, active filter, primary buttons and hover state for links.

### Neutral
- `ink` is the page ground; `sheet` and `sheet-deep` alternate section and panel surfaces. `paper` carries headings and values, `muted` body copy, `faint` scale numerals and metadata.

### Named Rules
**The Annotation Rule.** Gold is ink, never paint: it appears as text, hairlines and at most one solid block per region (the primary action or the active filter). No gold gradients, fills behind sections or glows.

**The Linework Rule.** Aquamarine draws structure. It never glows, never forms halos and never animates on hover.

## Typography

Montserrat is the only face (user commitment). Hierarchy comes from weight and size, not from a second family.

### Hierarchy
- `display`: hero name only, 800 weight, tight leading.
- `sheet-title`: one per section, balanced wrap, followed by a gold rule or a muted lead paragraph in a 12-column split.
- `heading`: role titles, project names, modal titles.
- `body`: 15–18px, measure capped at 62–72ch.
- `label`: small caps in gold for every field name inside title blocks and tables. Labels sit above values, never above section headings.

Numerals that compare (periods, years, counts) use tabular figures.

## Layout

- Max width 1280px (`max-w-7xl`), 16/24/40px side gutters by breakpoint.
- Sections stack vertically with 80px (mobile) / 112px (desktop) padding and alternate `ink` and `sheet-deep` grounds separated by a soft hairline.
- Section headers use a 12-column split: title left (6–7 cols), lead paragraph right.
- Tables and title blocks collapse from 4 or 12 columns to 2 or 1 on mobile; nothing scrolls horizontally.

## Elevation & Depth

Flat. Depth is expressed with borders: `--line-soft` for resting panels, `--gold-line` on hover/focus. Only modals carry a soft offset shadow to separate them from the dimmed page.

## Shapes

All corners 2px (`rounded.sheet`). Crop marks (two gold L-corners) are the only ornament and appear on interactive panels on hover/focus, or permanently on the hero portrait frame.

## Components

- **Dimension line** (`.dim`): hairline with aquamarine tick ends and a centred gold figure; used under the hero name.
- **Title block** (`.titleblock`): grid of labelled cells on hairlines; hero facts, profile sheet, contact channels, project metadata.
- **Panel** (`.panel`, `.panel-interactive`): sheet surface with soft hairline; interactive variant draws gold crop marks and warms its border on hover/focus.
- **Buttons** (`.btn-gold`, `.btn-line`): gold solid primary, hairline secondary; square corners, icon optional.
- **Tag** (`.tag`): technology notes, hairline border, no colour coding.
- **Career scale**: under each experience period, a 2015–2026 scale with a gold bracketed span showing the role's duration.
- **Parts schedule**: technology grid of hairline cells, logo on a paper tile so every brand mark stays legible on ink.

## Do's and Don'ts

- Do put every fact inside a labelled cell or table row.
- Do keep one solid gold element per region.
- Do animate only the hero sheet drawing itself on load; honour reduced motion.
- Don't use glows, blurred light blobs, glass or gradient text.
- Don't add eyebrow labels or `// section` kickers above headings.
- Don't use emoji or glyphs as icons; use the react-icons outline set.
- Don't round corners beyond 2px or add drop shadows to cards.
