// Drag the gold petal tip to twist and stretch the iris, or the turquoise dot to open its center.
const paper = "#102640"
const dawn = "#FFA769"
const glow = "#FFF3BD"
const tide = "#54DFD7"
const petals = 36
const xy = (r, a) => [r * cos(a), r * sin(a)]

// Show the shared dimensions of all the petals.
const Readout = ({ phase, outer, inner }) => (
  <VStack width={em(17.2)} gap={em(1)}>
    <Text font-family={mono} font-size={em(0.82)} color={tide}>02   /   POLAR STUDY</Text>
    <Text font-weight={bold} font-size={em(3)}>Iris</Text>
    <Box height={px(1)} background="#4A6473" />
    {[
      ["Phase", phase.toFixed(1) + "°"],
      ["Outer radius", outer.toFixed(2)],
      ["Inner radius", inner.toFixed(2)],
    ].map(([name, value]) => (
      <HStack align="center">
        <Text color="#C4D4D9" grow={1}>{name}</Text>
        <Text font-family={mono}>{value}</Text>
      </HStack>
    ))}
    <Box height={px(1)} background="#4A6473" />
    <Text font-size={em(0.86)} color={tide}>{`${petals} rotations of one curve`}</Text>
  </VStack>
)

return (
  <Interact
    params={{
      phase: { value: 24, min: -72, max: 72 },
      outer: { value: 1.85, min: 1.25, max: 2.15 },
      inner: { value: 0.39, min: 0.13, max: 0.85 },
    }}
    render={({ phase, outer, inner }) => {
      const twist = phase * d2r
      const tip = xy(outer, twist)

      // Each petal reaches the outer radius halfway through its loop.
      const point = (a, t) => {
        const s = sin(pi * t)
        const radius = inner + (outer - inner) * s ** 1.4
        const angle = a + twist * s + 0.38 * sin(tau * t)
        return xy(radius, angle)
      }

      return (
        <Page width={px(960)} height={px(640)} background={paper} color={glow} font-size={px(18)}>
          <Box padding={em(2)}>
            <HStack align="center" gap={em(0.7)}>
              <Readout phase={phase} outer={outer} inner={inner} />
              <Graph grow={1} aspect={1} xlim={[-2.32, 2.32]} ylim={[-2.32, 2.32]}>
                {range(petals).map(i => {
                  const a = tau * i / petals
                  const color = interp(tide, dawn, (1 + cos(a)) / 2)
                  return (
                    <SymLine f={t => point(a, t)} samples={121} stroke={color} stroke-width={px(1.7)} />
                  )
                })}
                <SymLine f={t => point(0, t)} samples={121} stroke={glow} stroke-width={px(3.6)} />
                <Line from={[0, 0]} to={tip} stroke={glow} stroke-dasharray={px(4)} />
                <Circle pos={[0, 0]} width={px(5)} fill={glow} stroke={none} />
                <Circle
                  id="tip" pos={tip} width={px(16)} fill={glow} stroke={paper} stroke-width={px(2)}
                  handle={([x, y]) => ({
                    phase: x || y ? atan2(y, x) * r2d : phase,
                    outer: hypot(x, y),
                  })}
                />
                <Circle
                  id="core" pos={[-inner, 0]} width={px(16)} fill={tide} stroke={paper} stroke-width={px(2)}
                  handle={([x]) => ({ inner: -x })}
                />
              </Graph>
            </HStack>
          </Box>
        </Page>
      )
    }}
  />
)
