---
category: networks
description: "Automatically rank, order, cluster, and connect identified elements."
---

# Flow

| Property | Default | Meaning |
|---|---|---|
| `children` | — | Identified elements, **Cluster** subgraphs, and **Edge** connections |
| `direction` | `"vertical"` | Main progression axis: `"vertical"`, `"horizontal"`, `"v"`, or `"h"` |
| `reverse` | `false` | Reverse rank progression (bottom-to-top or right-to-left) |
| `gap` | `em(1.25)` | Cross-axis gap between sibling nodes in the same rank |
| `rank-gap` | `em(2.4)` | Main-axis gap between consecutive ranks |
| `channel-gap` | `em(1.8)` | Spacing between parallel outer bypass corridors |
| `border-radius` | `em(0.5)` | Default orthogonal bend radius, and outer frame radius when bordered |
| `padding` | `0` | Outer frame padding, as in **Box** |
| `background` | — | Outer background paint |
| `border-width` / `border-color` | `0` / `"theme:border"` | Outer inside border |
| `clip` | `false` | Clip painting to the outer frame |

**Flow** measures its node subtrees and edge labels first, assigns hierarchical
ranks from [Edge](./Edge.md) topology, packs [Cluster](./Cluster.md) subgraphs,
and routes obstacle-avoiding connections automatically. Like [Node](./Node.md)
inside [Network](./Network.md), any element with a nonempty `id` is a node,
including rich cards containing [Latex](./Latex.md) formulas or [Plot](./Plot.md)
charts.

Feedback cycles are broken automatically during rank assignment while retaining
their authored edge directions and arrowheads. Edges spanning adjacent ranks
distribute their attachment ports along the facing boundaries; edges spanning
multiple ranks or carrying an explicit `side` route cleanly through staggered
outer bypass corridors without crossing intermediate nodes.

Configure shared edge defaults with `edge-*` scoped props such as `edge-radius`,
`edge-curve`, or `edge-head-size`; individual edges override them. Like Network,
each Flow establishes its own ID scope: giving a nested Flow an `id` makes it a
single node of an enclosing Flow or Network while keeping its inner IDs private.
