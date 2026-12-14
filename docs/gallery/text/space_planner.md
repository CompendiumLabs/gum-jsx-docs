---
category: layout
description: "Drag two walls independently to divide a studio into three rooms."
---

# Studio space planner

Drag the **vertical wall** left or right to change the workshop width.
Drag the **horizontal wall** on the right up or down to divide the space
between the office and meeting room. The total stays at 60 m².

Each wall is a handle in a [Group](../../elements/text/Group.md) representing
a 10 m by 6 m floor. The vertical wall uses only the horizontal fraction
to set `width`. The horizontal wall uses only the vertical fraction to set
`depth`. [Interact](../../elements/text/Interact.md) rounds each measurement
to the nearest tenth of a metre. The areas ignore wall thickness.
