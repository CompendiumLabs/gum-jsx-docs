---
category: plotting
description: "Drag a point along a damped wave to read its amplitude."
---

# Curve probe

Drag the orange point horizontally. A [Plot](../../elements/text/Plot.md)
with fixed limits maps the point back into seconds and amplitude. The
[Interact](../../elements/text/Interact.md) inverse keeps only the time.
The drawing computes the amplitude from the same function used by the curve,
so the probe stays on the line even when the pointer moves vertically.

The label flips its anchor halfway across the plot to keep its text inside
the data rectangle.
