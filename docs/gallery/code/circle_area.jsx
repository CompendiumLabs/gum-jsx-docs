// Step through a circle-area proof, then increase the number of sector pairs.
const story = (
  <Interact
    params={{
      page: { value: 1, min: 1, max: 3, step: 1 },
      pairs: { value: 8, min: 3, max: 48, step: 1 },
    }}
    render={({ page, pairs }) => {
      const titles = ["Slice the disk", "Separate the sectors", "Interleave the rows"]
      const captions = [
        `The ${2 * pairs} sectors have the same area and radius r.`,
        "Each row carries half the circumference, πr.",
        "As the slices get thinner, the shape approaches a rectangle of area πr × r.",
      ]

      // A unit sector has half-chord h and its chord sits d from the tip.
      const angle = pi / pairs
      const h = sin(angle / 2)
      const d = cos(angle / 2)
      const sector = i => {
        const sign = i % 2 ? -1 : 1
        const center = page === 1 ? i * angle : sign * pi / 2
        const x = page === 1 ? 0 : (i - pairs + 0.5) * h
        const y = page === 1 ? 0 : sign * (page === 2 ? 0.1 : -d / 2)
        const arc = linspace(-angle / 2, angle / 2, 17).map(a => [
          x + cos(center + a),
          y + sin(center + a),
        ])
        return (
          <Polygon points={[[x, y], ...arc]} fill={i % 2 ? yellow : blue} stroke={white} />
        )
      }
      return (
        <Page width={px(800)} height={px(500)} font-size={px(19)} color={slate}>
          <Group>
            <Text pos={[0.05, 0.1]} anchor={["start", "center"]} font-size={px(32)} font-weight={bold}>
              {titles[page - 1]}
            </Text>
            <Text pos={[0.95, 0.1]} anchor={["end", "center"]} font-family={mono}>
              {`0${page} / 03`}
            </Text>
            <Graph pos={[0.5, 0.5]} width={0.9} height={0.72} xlim={[-2.5, 2.5]} ylim={[-1.25, 1.25]}>
              {range(2 * pairs).map(sector)}
            </Graph>
            <Text pos={[0.5, 0.92]}>{captions[page - 1]}</Text>
          </Group>
        </Page>
      )
    }}
  />
)

return story
