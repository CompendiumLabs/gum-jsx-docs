---
category: layout
description: "Drag a partition to divide a studio into three rooms."
---

# Studio space planner

Drag anywhere on the horizontal wall. Moving right widens the workshop.
Moving down gives the office more space. The total stays at 60 m².

The horizontal wall doubles as a handle. Its left edge sits at `[x, y]`
in a [Group](../../elements/text/Group.md) that represents a 10 m by 6 m
floor. The inverse multiplies those fractions by 10 and 6 to recover metres.
The [Interact](../../elements/text/Interact.md) rounds to the nearest tenth
of a metre, then recalculates all three areas. The plan ignores wall thickness.
