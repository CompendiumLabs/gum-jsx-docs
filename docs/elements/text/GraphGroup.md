---
category: plotting
description: "A transparent container that groups marks and positioned annotations in an enclosing Graph or Plot coordinate frame."
---

# GraphGroup

| Property | Default | Meaning |
|---|---|---|
| `clip` | `false` | Clip grouped children to the enclosing graph area |
| `interactive-only` | `false` | Omit the entire group from static exports and inferred data limits |

**GraphGroup** bundles geometry marks and positioned annotations into a single
element while keeping the enclosing [Graph](./Graph.md), [Plot](./Plot.md),
[BarPlot](./BarPlot.md), or [Network](./Network.md) data coordinate system and
projection.

Unlike [Group](./Group.md), which establishes a new `[0, 1]` fractional canvas,
**GraphGroup** shares its parent's exact coordinate frame:

- Marks such as [Line](./Line.md), [Polyline](./Polyline.md), and [Arrow](./Arrow.md)
  continue to map data coordinates and contribute to automatic `xlim` and `ylim`
  inference on the enclosing graph.
- Positioned children (`pos={[x, y]}` or projected records such as
  `pos={{theta, r}}`) place [Text](./Text.md), [Box](./Box.md), or math labels in
  the same data space, and [Interact](./Interact.md) `handle` grips retain their
  data-coordinate bindings.
- Style props set on **GraphGroup** (`stroke`, `stroke-width`, `fill`, `color`,
  `font-size`, `opacity`) inherit to every mark and annotation inside it.

This makes **GraphGroup** ideal as the root element of reusable composite
components—such as circuit symbols, dimension callouts, or labeled vectors—so
callers can pass style overrides, `clip`, `id`, `debug`, or `interactive-only`
to the component as a single unit.

**GraphGroup** must be placed inside a coordinate container (or another
**GraphGroup**). Because it shares the parent coordinate canvas directly, do not
set `pos`, `anchor`, `handle`, `width`, `height`, `aspect`, or `fit` on
**GraphGroup** itself; size or position its children instead.
