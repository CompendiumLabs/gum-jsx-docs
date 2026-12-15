---
category: layout
description: "Pan a plot with drag and move a point on it with handle."
---

# Dragging

Open this example in Studio and drag the grid. The entire vector follows
your pointer. Now grab the red point. Only the tip moves. In **Params**,
watch which pair of inputs changes.

Both gestures update an [Interact](../../elements/text/Interact.md).
Each updater receives a pair of numbers and the starting parameter values,
and returns just the parameters to change.

## Pan the view

Give the canvas a `drag` updater. The pair is the total displacement since
you pressed down, measured in the coordinates used to position children.
On this [Plot](../../elements/text/Plot.md), moving one tenth of the data
area to the right and down gives `[1, -0.6]`. The axes span ten units
horizontally and six vertically, and y increases upwards.

```jsx
drag={([dx, dy]) => ({ cx: cx - dx, cy: cy - dy })}
```

Subtracting the displacement moves the center of the view to the left
and up, so the drawing moves right and down. The limits, captured `cx`
and `cy`, and pointer scale all come from the start of the gesture.
You can also write the updater outside `render` and use its second argument.

```jsx
const pan = ([dx, dy], start) => ({
  cx: start.cx - dx,
  cy: start.cy - dy,
})
```

Reversing a limit or flipping an axis changes the sign automatically.
Plot margins and axis labels are outside the drag area.

## Move a point

Give a positioned child a `handle`. Its updater receives the new position
of the child's anchor, in the same units as `pos`. The red point uses
`handle={["x", "y"]}`, shorthand for `handle={([x, y]) => ({ x, y })}`.
Grabbing the edge of the point preserves the offset from its center.

Handles take priority over canvas drags. If you start on the grid and
cross the red point, you keep panning until you release.

## Turn a view

For a camera, you might want one full turn per canvas width. A
[Group](../../elements/text/Group.md) measures movement in fractions of
its width and height, with right and down positive. A quarter-width
drag to the right adds 90 degrees at any preview scale.

```jsx
<Group drag={([dx], start) => ({ angle: start.angle + 360 * dx })}>
  {view}
</Group>
```

The [draggable globe](../../gallery/text/globe_drag.md) uses both directions
to turn and tilt a map. This also works around a [Graph](../../elements/text/Graph.md)
with a custom projection. Put `drag` on the enclosing Group because the
projection only maps data to the screen.
