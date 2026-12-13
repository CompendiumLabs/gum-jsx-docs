---
category: layout
description: "Make a drawing with adjustable numeric parameters and optional drag handles."
---

# Interact

Return **Interact** at the top level. Open **Params** in Studio to change
the inputs, or drag the blue bob in the preview. The CLI renders the drawing
at its declared values.

| Property | Default | Meaning |
|---|---|---|
| `params` | Required | Named numeric inputs, each with `value` and optional `min`, `max` and `step` |
| `render` | Required | Function of the current values returning one Gum element |
| `handles` | `{}` | Each handle name maps to a pair of parameter names or an inverse function |

Set both bounds for a slider. A step counts from `min` or from zero if
there is no lower bound. Choose a finite default within bounds and on the
step grid. Studio previews each change and writes numeric `value` literals
on release. Escape cancels the active edit. Write
`value` after any spread, as in `{ ...bounds, value: 2 }`.

If a gesture changes a computed value or would leave the saved drawing invalid,
the whole change stays in preview. Use **Revert preview** to clear temporary
changes. Exports use the saved source. Reloading discards previews.

## Dragging

Put `handle="bob"` on a positioned child and supply `handles.bob`. Studio
places the grip at the child's `pos`. The inverse takes `([x, y], start)`.
The point uses the same units as `pos`, and `start` holds the parameter
values at pointer down. Use fractions in a [Group](Group.md), as in the
[space planner](../../gallery/text/space_planner.md), or data units in a
Cartesian [Graph](Graph.md), [Plot](Plot.md) or [Network](Network.md) with
fixed limits. The grip stays out of exports.

For direct position updates use `handles={{ dot: ["x", "y"] }}`. It maps
the horizontal and vertical coordinates to the two named parameters. Try
[network routing](../../gallery/text/network_drag.md) or
[panel dimensions](../../gallery/text/panel_dimensions.md).
Use a function for constraints like the [curve probe](../../gallery/text/plot_probe.md),
which takes only the horizontal coordinate. The arrow keys nudge a focused
ring. Shift increases the distance.

The pendulum converts angle and length to a point. Dragging runs the inverse
calculation using `atan2` and `hypot`. Omit `length` from the update to make
the bob follow a circular arc. See [Bézier handles](../../gallery/text/bezier_handles.md)
for two independently draggable points.

## Reusing a drawing

Assign the JSX to `const model = (...)`. Return `model` to keep it interactive,
or call `model.render({ angle: 45 })` for a single pose. Overrides are snapped
and clamped. Unspecified inputs retain their defaults.
Generate random samples before constructing the model so that each call to
`render` uses the same data throughout a drag.

A [Video](Video.md) can call `model.render({ angle: 45 * sin(time) })` for
each frame. For [slides](../../gallery/text/circle_area.md), give `page` a
`step` of `1` and return a [Page](Page.md) or [Slide](Slide.md) from
`render`. Map the desired page numbers into a [Document](Document.md) to
export the full sequence.
