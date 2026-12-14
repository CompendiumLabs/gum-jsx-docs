---
category: geometry
description: "Resize a rectangular panel with dimension arrows and an area readout."
---

# Panel dimensions

Drag the blue square at the top right to change the width and height in whole centimetres.
The lower left stays at the origin. The [Graph](../../elements/text/Graph.md)
uses equal horizontal and vertical scales so the proportions stay accurate.

One [Interact](../../elements/text/Interact.md) binding maps the corner to
`["width", "height"]`. The outline, dimension arrows and area all use those
same measurements. The square uses `interactive-only` so it disappears
when you export the drawing.
