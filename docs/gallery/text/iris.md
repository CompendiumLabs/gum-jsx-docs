---
category: geometry
description: "Drag two points to shape an iris made of 36 rotated petals."
---

# Iris

Drag the **gold tip** around the center to twist the petals. Pull it
outward to lengthen them. Drag the **turquoise dot** left or right to
open or close the center.

Each petal is a [SymLine](../../elements/text/SymLine.md) that starts on
the inner circle, reaches the outer radius at `t = 0.5`, then loops back.
The next petal starts 10° farther around the circle. Try changing the sign
of **phase** in Params to reverse the twist.

Both handles use the same [Graph](../../elements/text/Graph.md) coordinates.
The gold tip updates two [Interact](../../elements/text/Interact.md)
parameters together. `atan2(y, x)` gives the phase in radians and
`hypot(x, y)` gives the outer radius. The turquoise dot sits at
`[-inner, 0]`, so its updater only needs the horizontal coordinate.
