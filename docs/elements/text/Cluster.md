---
category: networks
description: "Group nodes into a titled, bordered subgraph inside Flow."
---

# Cluster

| Property | Default | Meaning |
|---|---|---|
| `children` | — | Member nodes and optional **Edge** declarations |
| `title` | — | String, number, or element header placed at the top-start of the cluster |
| `padding` | `em(0.9)` | Space around member nodes inside the cluster frame |
| `border-width` | `px(1)` | Inside border thickness |
| `border-color` | `"theme:border"` | Cluster border paint |
| `border-radius` | `em(0.5)` | Rounded corner radius, as in **Box** |
| `background` | — | Cluster background paint |

**Cluster** groups member nodes into a contiguous visual stage inside
[Flow](./Flow.md). Flow keeps a cluster's members together within each rank,
reserves clearance for its `padding` and `title`, and draws the surrounding
frame behind the nodes and edges.

Style the generated header with `title-*` scoped props such as `title-color`,
`title-font-size`, `title-background`, `title-padding`, and
`title-border-radius`. Member nodes remain directly addressable by
[Edge](./Edge.md) connections from inside or outside the cluster.
