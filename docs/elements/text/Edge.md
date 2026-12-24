---
category: networks
description: "A connection rendered with Arrow's shaft, heads, and paint options."
---

# Edge

| Property | Default | Meaning |
|---|---|---|
| `start` / `end` | Required | Element IDs, or elements with IDs |
| `start-side` / `end-side` | Automatic | `"top"`, `"right"`, `"bottom"`, or `"left"` in each node's local frame |
| `start-loc` / `end-loc` | `0.5` in Network, distributed in Flow | Position along the chosen side, from zero to one |
| `points` | `[]` | Intermediate points in **Network** |
| `space` | `"data"` | In **Network**, `"local"` makes numeric waypoints fractional layout lengths |
| `curve` | `true` in Network unless radius is set, `false` in Flow | Smooth route with endpoint tangents normal to the node boundaries |
| `radius` | `0` in Network, `em(0.5)` in Flow | Rounded polyline corners in px/em/fractional lengths |
| `gap` | `0` in Network, `px(2)` in Flow | Distance from each boundary to the arrow endpoint |
| `label` | — | Measured string, number, or element badge placed along the route |
| `side` | Automatic | Preferred outer bypass side in **Flow**: `"top"`, `"right"`, `"bottom"`, or `"left"` |
| `start-head` / `end-head` | `false` / `true` | Arrowheads at the respective endpoints |
| `head-size` | `px(9)` | Arrowhead length |

A connection rendered with [Arrow](./Arrow.md)'s shaft, heads, and paint options.
It must be a direct child of [Network](./Network.md) or [Flow](./Flow.md) (including
inside a [Cluster](./Cluster.md)), where `start` and `end` resolve
against the completed placements of identified elements, whether [Node](./Node.md)
or anything else. Passing an element uses its ID; it does not add that element to
the diagram. Style an optional `label` badge with `label-*` scoped props such as
`label-color`, `label-background`, `label-border-color`, and `label-border-radius`.

Flow distributes ports along the facing sides and routes long connections
through outer lanes. Choose a lane with `side` across the direction of flow.
Flow reserves space between ranks for measured labels and extra space beside
a rank for loops. Edge labels inherit the edge style in both layouts.

## Manual routing in Network

Automatic sides face the other node, or the nearest intermediate waypoint when
one is provided. Side names are local to each node, so a rotated node's `"top"`
rotates with its frame. Locations run left-to-right for top/bottom and top-to-bottom
for left/right. Near a rounded corner, the attachment follows the visible ellipse.
`gap` moves the endpoint outward along the boundary's normal.

The default curve leaves and enters the boundaries perpendicularly. `curve={false}`
connects the endpoints and waypoints with straight segments. Setting `radius`
selects a rounded polyline and adds short outward segments at its endpoints;
an explicit `curve` takes precedence. **Edge** inherits Arrow's `tension`,
`head-width`, `head-open`, `head-curve`, `head-barb`, and scoped head paint options.

In Network, an edge with equal start/end IDs draws a self loop from the right
side to the top by default. Use side/location overrides and waypoints to choose another
route. Ordinary routes do not perform obstacle avoidance.

Numeric waypoints use Network's data mapping, including axis reversal. px/em
waypoints stay in network-local pixels. The endpoints always come from the
placed node boundaries, regardless of the waypoint coordinate space.
