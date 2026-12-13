---
category: networks
description: "Drag a node to reroute its three connections."
---

# Network routing

Move the ring on the top edge of Join. The node moves in the fixed data
coordinates of the [Network](../../elements/text/Network.md), and its three
edges follow the new boundary.

The [Interact](../../elements/text/Interact.md) binding
`join: ["x", "y"]` writes the two coordinates directly. Each drag updates
both inputs in one edit. The node's `anchor` puts the ring on its border
so the label stays readable.
