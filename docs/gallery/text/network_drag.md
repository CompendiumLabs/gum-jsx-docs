---
category: networks
description: "Drag a node to reroute its three connections."
---

# Network routing

Drag the Join node by its label or border. The node moves in the fixed data
coordinates of the [Network](../../elements/text/Network.md), and its three
edges follow the new boundary.

The [Interact](../../elements/text/Interact.md) binding
`handle={["x", "y"]}` writes the two coordinates directly. Each drag updates
both inputs in one edit.
