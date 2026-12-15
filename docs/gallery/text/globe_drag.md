---
category: maps
description: "Follow Magellan and Elcano on a draggable orthographic globe. Turn each marker toward you to read about the voyage."
---

# The first circumnavigation

Drag the globe to bring a red dot toward the center. The larger dot marks
the event described on the left. Follow the arrows west from Spain, or set
longitude to `124` and latitude to `10.3` in **Params** to visit Mactan.

Ferdinand Magellan led five ships into the Atlantic in September 1519. He
was [killed at Mactan](https://philhistoricsites.nhcp.gov.ph/registry_database/lapulapu/)
on April 27, 1521. Two ships reached the Spice Islands. While *Trinidad*
stayed for repairs, Juan Sebastián Elcano took *Victoria* west across the
Indian Ocean. On September 6, 1522, the ship returned to Sanlúcar de
Barrameda with 18 of the original crew.

The line sketches the fleet’s route and *Victoria*’s return, based on
[Spain’s National Geographic Institute map](https://www.ign.es/web/resources/expo/madrid2019/VueltaMundo_web.pdf).
The waypoints are approximate and the borders are modern. The
[Library of Congress](https://www.loc.gov/item/today-in-history/november-28/)
describes the Pacific crossing and the crew’s landfall on Guam.

## How it works

The [Group](../../elements/text/Group.md) around the globe measures a drag
in fractions of its width and height. Dragging a quarter of the width
moves the map one 30° grid interval. [Interact](../../elements/text/Interact.md)
wraps longitude at 180° and limits latitude to the poles.

Three [GeoMap](../../elements/text/GeoMap.md) layers share an orthographic
projection, rotation and sphere fit. The first draws the water and a blue
30° grid. The second draws the countries over the grid, so the lines stop
at the coast. The third projects the route and markers, clipping the GeoJSON
`LineString` at the horizon even when it crosses the date line.

The stop closest to the center supplies both the large dot and the caption. See
[Projected city markers](globe_markers.md) for the same palette and a
different way to position markers.
