---
category: geometry
description: "Shape a cubic Bézier curve with draggable control points."
---

# Bézier handles

Drag either blue control point in Studio, then move `t` in **Params**.
Each blue dot divides an edge of the control polygon in the same proportion
`t`. Repeating the operation gives two red dots, then the point on the curve.
This is de Casteljau’s algorithm.

The two handles share a [Graph](../../elements/text/Graph.md). Each direct binding
sets just one pair of coordinates. The [Interact](../../elements/text/Interact.md)
redraws the entire construction from those values.

To animate the same drawing, replace the first `return (` with `const demo = (`
and append the following [Video](../../elements/text/Video.md).

```jsx
return (
  <Video
    size={[792, 504]}
    fps={25}
    duration={4}
    frame={({ frame }) => demo.render({ t: frame / 99 })}
  />
)
```
