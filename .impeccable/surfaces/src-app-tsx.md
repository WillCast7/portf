---
version: 1
slug: "src-app-tsx"
primary_target: "src/App.tsx"
related_targets: []
---

# Surface brief: portfolio (single page)

- Scope: whole page (hero, about, experience, technologies, skills, projects + modal, education, contact, navbar). Redesign of the visual world only; sections, order, copy and behavior stay.
- Mode: Experience (portfolio), audience recruiters and companies deciding to shortlist.
- Job: role, seniority and CV reachable in seconds; lifecycle and architecture leadership read as the lead story.
- Constraints: dark ground, white text, aquamarine accent, gold secondary accent, Montserrat; no teal glow hovers, no blurred light blobs, no template look, gold never ostentatious; ES/EN parity; GitHub Pages static build.

## Direction contract

THESIS: The portfolio is a drawing set for a career: every section is a sheet with frame, dimensions and a title block, proving an architect who documents and ships. It refuses the dark dev-portfolio default of glass cards, glow hovers and gradient names.

OWN-WORLD: Ink ground #0B0F17 and sheet #0E1622; hairline aquamarine linework for frames, grids and dimension lines; gold #C9A75D as annotation ink for title-block labels, dimension figures and the one solid primary action per region. Square 2px corners, labeled cells, tick-ended dimension lines, crop marks.

STORY: The visitor reads name and role on the cover sheet, sees the 10+ year span drawn as a dimension, scans the experience as entries placed on a dimensioned time axis, opens projects as detail sheets, and downloads the CV or writes from the contact title block.

FIRST VIEWPORT: Full-height cover sheet inside a hairline frame with a faint 48px grid; name at ~7rem left, role line and stack beneath, a dimension line spanning the name labelled with the career span; portrait as a framed detail at right with callout leader; a title block anchored bottom-right holding role, stack, languages and location; gold "Descargar hoja de vida" primary, outline "Ver proyectos" secondary, both above the fold.

FORM: Plano técnico (Impeccable's pick, position 1 of grounded list); seed:cf3d4255d69e7987

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Signature
- Interaction: crop marks draw in at the four corners of a panel on hover/focus; border shifts from aquamarine hairline to gold.
- Motion: once on load, the cover frame and the span dimension line draw themselves (stroke reveal), then text settles; disabled under prefers-reduced-motion.
