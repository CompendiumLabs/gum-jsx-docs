---
category: networks
description: "Automatically rank, order, cluster, and connect identified elements."
---

# Flow

| Property | Default | Meaning |
|---|---|---|
| `children` | — | Identified elements, [Cluster](./Cluster.md) groups and [Edge](./Edge.md) connections |
| `direction` | `"vertical"` | Progress vertically (`"v"`) or horizontally (`"horizontal"`, `"h"`) |
| `reverse` | `false` | Progress from bottom to top or right to left |
| `gap` | `em(1.25)` | Minimum space between siblings across the flow |
| `rank-gap` | `em(2.4)` | Minimum space between ranks along the flow |
| `channel-gap` | `em(1.8)` | Space between outer routes |
| `edge-radius` | `em(0.5)` | Corner radius for routed edges |
| `edge-gap` | `px(2)` | Distance between node outlines and arrow endpoints |
| `edge-curve` | `false` | Draw splines through the route |
| `align` | `"start"` | Position the diagram inside a larger allocation |
| `padding`, `background`, `border-*`, `clip` | As in **Box** | Decorate the outer frame |

**Flow** lays out a directed graph. Give each node an `id` and connect the IDs
with edges. [Node](./Node.md) provides a simple framed label. A card, a formula,
a chart or a nested Flow can serve as a node too.

Flow measures the nodes at their natural sizes and assigns them to ranks
from their connections. Set `rank` on a Node to choose its level explicitly.
A feedback edge keeps its authored direction and arrowhead. Reversing the
flow reverses the order of the ranks.

Each cluster reserves a band across the ranks its members occupy. Titles
and edge labels participate in sizing. Parallel labels have separate slots
between ranks. A long edge travels around the outside of the diagram. Use
`side="left"` or `"right"` for a vertical flow, or `"top"` or `"bottom"`
for a horizontal flow, to choose a bypass. Routes can cross one another.

Use `edge-*` props for shared defaults. For instance, `edge-radius={0}`
makes sharp turns while `border-radius` controls the outer frame. Each edge
can override the defaults with its own `radius`, `head-size`, `stroke` and
other arrow options.

Fractional `gap` and `channel-gap` use the established inner dimension across
the flow. Fractional `rank-gap` uses the dimension along it. With natural
dimensions, use px or em lengths. Set `fit` on the Flow to shrink the entire
diagram to fit an offer.

A nested Flow has its own ID scope. Its `id` identifies the whole diagram in
the enclosing Flow or [Network](./Network.md). Use Network when you want
explicit positions or intermediate edge points.
