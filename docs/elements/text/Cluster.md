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

Place **Cluster** directly inside [Flow](./Flow.md). Its frame spans the ranks
occupied by its members. Flow reserves room for the widest row of members,
internal labels, title, padding and border. Font and paint props inherit to
members. For a graph with its own layout and ID scope, use a nested Flow.

Style the generated header with `title-*` scoped props such as `title-color`,
`title-font-size`, `title-background`, `title-padding`, and
`title-border-radius`. Member nodes remain directly addressable by
[Edge](./Edge.md) connections from inside or outside the cluster.
