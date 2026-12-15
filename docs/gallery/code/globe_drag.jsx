// Turn the globe to follow the Magellan–Elcano expedition.
const world = world_countries()
const paper = interp(white, blue, 0.06)
const water = interp(white, blue, 0.15)
const land = interp(blue, green, 0.6)
const muted = interp(slate, white, 0.35)

// Each stop begins a leg. The intermediate points sketch its course at sea.
// Based on Spain’s Instituto Geográfico Nacional, La primera vuelta al mundo.
const stops = [
  {
    name: 'Sanlúcar de Barrameda', pos: [-6.35, 36.78], date: '20 September 1519',
    note: 'Five ships sailed west for the Spice Islands. Only Victoria returned to this port, on 6 September 1522.',
    via: [
      [-9, 35], [-16.5, 28.4], [-19, 19], [-17.7, 12], [-14, 8], [-18, 8],
      [-25, 5], [-31, -2], [-35.5, -8], [-37, -13], [-40.5, -18], [-42, -23.3],
    ],
    arrow: 7,
  },
  {
    name: 'Rio de Janeiro', pos: [-43.9, -23], date: '13 December 1519',
    note: 'After two weeks near Rio, the fleet headed south, searching each bay for a passage to the Pacific.',
    via: [
      [-45, -24.6], [-48, -27], [-51, -32], [-55, -35.6], [-57.5, -35],
      [-56.5, -38.5], [-62, -41.4], [-64, -46],
    ],
  },
  {
    name: 'Puerto San Julián', pos: [-67.7, -49.3], date: 'May 1520',
    note: 'As winter approached, Magellan sent the smallest ship, Santiago, to scout the coast. It ran aground.',
    via: [[-67.5, -50.5], [-68.3, -52.4], [-69.5, -52.6]],
  },
  {
    name: 'Strait of Magellan', pos: [-70.9, -53.2], date: 'November 1520',
    note: 'Four ships entered the strait. One turned back to Spain. The other three reached the Pacific.',
    via: [
      [-71, -53.9], [-72, -53.6], [-75, -52.6], [-76.5, -48], [-78, -43],
      [-76, -36], [-78, -33], [-85, -29], [-99, -22], [-115, -20], [-129, -14],
    ],
    arrow: 9,
  },
  {
    name: 'South Pacific', pos: [-139, -15], date: 'January 1521',
    note: 'Nearly two months after leaving the strait, the crews sighted an island but could find no supplies.',
    via: [[-152, -11], [-164, -3], [-175, 9], [178, 12], [165, 13.5]],
    arrow: 2,
  },
  {
    name: 'Guam', pos: [144.75, 13.4], date: '6 March 1521',
    note: 'Some sailors had resorted to eating leather. On Guam they ate fresh food for the first time in 99 days.',
    via: [[135, 12], [125.7, 10.7], [125.1, 9.8], [124.5, 10.5]],
  },
  {
    name: 'Mactan, Philippines', pos: [124, 10.3], date: '27 April 1521',
    note: 'Lapulapu and his warriors repelled a Spanish attack on the island. Magellan died in the fighting.',
    via: [
      [123.3, 9], [122.2, 8.6], [118.5, 9.4], [117, 7.6], [115, 5],
      [116.5, 7.3], [121, 6.4], [125.5, 5.4],
    ],
  },
  {
    name: 'Tidore, Spice Islands', pos: [127.4, 0.68], date: '21 December 1521',
    note: 'Victoria sailed west with a cargo of cloves. The leaking Trinidad stayed behind for repairs.',
    via: [
      [126, -1.5], [126, -4.3], [127, -7], [125.5, -8.3], [123, -9.5], [123.6, -10.2],
      [116, -15], [108, -21], [104, -28], [95, -33], [87, -36],
    ],
    arrow: 9,
  },
  {
    name: 'Amsterdam Island', pos: [77.5, -37.8], date: '18 March 1522',
    note: 'The crew sighted a volcanic island in the Indian Ocean but could find no place to land.',
    via: [[68, -36], [59, -37.5], [51, -40], [43, -40], [36, -36], [26, -36], [20, -35.5]],
    arrow: 3,
  },
  {
    name: 'Cape of Good Hope', pos: [18.4, -34.5], date: 'May 1522',
    note: 'A break in the clouds let the pilot measure the Sun’s height. Victoria had cleared the cape.',
    via: [[14, -31], [9, -24], [1, -14], [-8, -5], [-14, 0], [-18, 7], [-19, 14]],
    arrow: 3,
  },
  {
    name: 'Cape Verde', pos: [-23.6, 14.9], date: 'July 1522',
    note: 'Elcano escaped after Portuguese officials detained 13 sailors. Victoria reached Spain on 6 September.',
    via: [[-27, 14], [-33, 28], [-33.5, 31], [-33, 33], [-29, 39], [-23, 37], [-13, 36], [-9, 36]],
    arrow: 1,
  },
]

// Close the route at the same Spanish port on 6 September 1522.
const coordinates = stops.flatMap(({ pos, via }) => [pos, ...via])
const route = geojson({ type: 'LineString', coordinates: [...coordinates, stops[0].pos] })
const wrap = lon => lon - 360 * round(lon / 360)

// Direction arrows follow short sections of the same geographic path.
const arrows = stops.filter(s => s.arrow).map(({ via, arrow }) => (
  <Arrow
    from={via[arrow - 1]} to={via[arrow]} stroke-width={0}
    head-fill={red} head-size={em(0.65)} head-width={0.85}
  />
))

// Draw the 30° grid with the water so the land covers it.
// Meridians follow great circles, while parallels need intermediate points.
const grid = geojson({
  type: 'MultiLineString',
  coordinates: [
    ...range(-180, 180, 30).map(lon => [[lon, -90], [lon, 0], [lon, 90]]),
    ...range(-60, 90, 30).map(lat => linspace(-180, 180).map(lon => [lon, lat])),
  ],
})

// The closest stop has the largest cosine of its angular distance from the center.
function nearest(longitude, latitude) {
  const rad = pi / 180
  const depth = ([lon, lat]) =>
    sin(lat * rad) * sin(latitude * rad) +
    cos(lat * rad) * cos(latitude * rad) * cos((lon - longitude) * rad)
  return stops.reduce((a, b) => depth(a.pos) > depth(b.pos) ? a : b)
}

// Keep the account in place while the highlighted stop changes.
const Story = ({ stop }) => (
  <TextCol grow={1} basis={0} gap={em(1)}>
    <Text font-family={mono} font-size={em(0.85)} font-weight={bold} color={muted}>
      1519 — 1522
    </Text>
    <Text font-size={em(1.95)} font-weight={bold} line-height={em(1.08)}>
      {'The first\ncircumnavigation'}
    </Text>
    <Text line-height={em(1.4)}>
      Ferdinand Magellan led five ships from Spain. He was killed at Mactan in 1521.
      Juan Sebastián Elcano brought <Span font-style="italic">Victoria</Span> home with 18 of the original crew.
    </Text>
    <HLine height={0} stroke={interp(slate, white, 0.75)} />
    <TextCol gap={em(0.4)}>
      <HStack align="center" gap={em(0.5)}>
        <Circle width={em(0.65)} fill={red} stroke={white} stroke-width={em(0.1)} />
        <Text font-family={mono} font-size={em(0.8)} color={muted}>{stop.date}</Text>
        <Spacer />
        <Text font-family={mono} font-size={em(0.8)} color={muted}>
          {stops.indexOf(stop) + 1} / {stops.length}
        </Text>
      </HStack>
      <Text font-size={em(1.25)} font-weight={bold}>{stop.name}</Text>
      <Text height={em(4.2)} line-height={em(1.35)}>{stop.note}</Text>
    </TextCol>
    <Text font-size={em(0.8)} color={muted}>Drag the globe to explore the route.</Text>
  </TextCol>
)

return (
  <Interact
    params={{
      longitude: { value: -30, min: -180, max: 180, step: 0.1 },
      latitude: { value: -14, min: -90, max: 90, step: 0.1 },
    }}
    render={({ longitude, latitude }) => {
      const stop = nearest(longitude, latitude)
      const view = {
        width: 1, height: 1, projection: 'orthographic',
        rotate: [-longitude, -latitude], fit_to: 'sphere', padding: 0.02,
      }
      return (
        <TextBox
          width={em(51)} font-size={px(20)} color={slate} fit
          padding={em(1.5)} background={paper}
        >
          <HStack gap={em(1.25)} align="center">
            <Story stop={stop} />
            <Group
              width={em(27)} height={em(27)}
              drag={([dx, dy]) => ({
                longitude: wrap(longitude - 120 * dx),
                latitude: latitude + 120 * dy,
              })}
            >
              <GeoMap
                {...view} source={grid} background={water}
                border-color={interp(white, blue, 0.38)} border-width={em(0.045)}
              />
              <GeoMap
                {...view} source={world} fill={land}
                border-color={paper} border-width={em(0.035)}
              />
              <GeoMap
                {...view} source={route} fill={none}
                border-color={white} border-width={em(0.25)}
                stroke={red} stroke-width={em(0.15)}
              >
                {arrows}
                <Points
                  points={stops.map(s => s.pos)} point-size={em(0.55)}
                  fill={red} stroke={white} stroke-width={em(0.1)}
                />
                <Circle
                  pos={stop.pos} width={em(1.05)}
                  fill={red} stroke={white} stroke-width={em(0.16)}
                />
              </GeoMap>
            </Group>
          </HStack>
        </TextBox>
      )
    }}
  />
)
