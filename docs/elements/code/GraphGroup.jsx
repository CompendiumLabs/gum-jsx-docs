// A reusable component combining data-space geometry and a positioned label.
const Resistor = ({ x1, x2, y, label, ...props }) => {
  const lead = (x2 - x1 - 1.2) / 2
  const x0 = x1 + lead
  const zig = range(0, 6).map(i => [
    x0 + 0.1 + i * 0.2,
    y + (i % 2 === 0 ? 0.22 : -0.22),
  ])
  return (
    <GraphGroup stroke-width={px(2)} fill={none} {...props}>
      <Polyline points={[[x1, y], [x0, y], ...zig, [x2 - lead, y], [x2, y]]} />
      <Frame
        pos={[(x1 + x2) / 2, y + 0.55]}
        padding={[em(0.35), em(0.12)]}
        background={white}
        border-radius={em(0.2)}
      >
        <Text font-size={em(0.85)}>{label}</Text>
      </Frame>
    </GraphGroup>
  )
}

return (
  <Box font-size={px(17)} padding={em(0.75)}>
    <Graph width={px(420)} height={px(180)} xlim={[0, 6]} ylim={[-1, 1.4]}>
      <Resistor x1={0.4} x2={2.9} y={0} label="R1 = 10 kΩ" stroke={blue} color={blue} />
      <Resistor x1={3.1} x2={5.6} y={0} label="R2 = 20 kΩ" stroke={green} color={green} />
      <Circle pos={[3, 0]} width={px(7)} fill={slate} stroke={none} />
    </Graph>
  </Box>
)
