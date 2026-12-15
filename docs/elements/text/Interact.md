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

Set both bounds for a slider. A step counts from `min` or from zero if
there is no lower bound. Choose a finite default within bounds and on the
step grid. Studio previews each change and writes numeric `value` literals
on release. Escape cancels the active edit. Write
`value` after any spread, as in `{ ...bounds, value: 2 }`.

If a gesture changes a computed value or would leave the saved drawing invalid,
the whole change stays in preview. Use **Revert preview** to clear temporary
changes. Exports use the saved source. Reloading discards previews.

## Drag a canvas

Give a canvas `drag={([dx, dy], start) => ...}` to start a gesture anywhere
in its frame. The updater receives the total displacement since pointer down
and returns the inputs to change. Both the coordinate frame and the starting
values stay fixed throughout the gesture.

- A [Group](Group.md) uses fractions of its width and height, positive right and down.
- A Cartesian [Graph](Graph.md), [Plot](Plot.md), [BarPlot](BarPlot.md) or
  [Network](Network.md) uses data units, including axis flips and reversed
  limits. Plot margins are outside the drag area.

For example, `drag={([dx, dy]) => ({ cx: cx - dx, cy: cy - dy })}` pans a
view centered at `[cx, cy]`. A positioned handle takes priority. Try
[dragging the grid and the point](../../guides/text/dragging.md).

## Drag a positioned element

Give a positioned child a `handle` to make the element itself draggable.
Its size, fill, stroke and contents are ordinary Gum styles. You can grab
anywhere on the element. The point passed to the updater follows its
`pos`, so grabbing the edge of a node keeps that edge under the pointer.

- `handle={["x", "y"]}` writes the two coordinates directly to the named
  inputs. See [network routing](../../gallery/text/network_drag.md).
- `handle={([x]) => ({ time: x })}` returns just the inputs to change.
  The [curve probe](../../gallery/text/plot_probe.md) ignores vertical
  motion and computes the height from the curve.
- `interactive-only` shows a positioned child only while dragging is
  enabled in Studio. Use it for a control like the square in
  [panel dimensions](../../gallery/text/panel_dimensions.md). Ordinary
  draggable elements remain visible in static output.

The updater receives `([x, y], start)` in the same numeric units as `pos`.
Use fractions in a [Group](Group.md), as in the
[space planner](../../gallery/text/space_planner.md), or data units in a
Cartesian [Graph](Graph.md), [Plot](Plot.md) or [Network](Network.md) with
fixed limits. Both `start` and the variables captured by the updater come
from the beginning of the drag. To adjust values with the keyboard, use
the fields or sliders in **Params**.

The pendulum converts angle and length to a point. Dragging runs the inverse
calculation using `atan2` and `hypot`. Omit `length` from the update to make
the bob follow a circular arc. [Iris](../../gallery/text/iris.md) uses a
similar calculation to twist and stretch 36 petals with one drag. See
[Bézier handles](../../gallery/text/bezier_handles.md) for two independently
draggable points.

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
