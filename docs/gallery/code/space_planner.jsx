// Drag either interior wall to resize the rooms in a 10 m by 6 m studio.
const Room = ({ name, color, x, y, w, h }) => (
  <Group pos={[x, y]} anchor="start" width={w} height={h}>
    <Rect fill={interp(white, color, 0.12)} stroke={none} />
    <VStack pos={[0.5, 0.5]} align="center" gap={px(6)}>
      <Text font-weight={bold} font-size={px(22)}>{name}</Text>
      <Text font-family={mono}>{`${(60 * w * h).toFixed(2)} m²`}</Text>
    </VStack>
  </Group>
)

return (
  <Interact
    params={{
      width: { value: 6, min: 3, max: 7, step: 0.1 },
      depth: { value: 2.5, min: 2, max: 4, step: 0.1 },
    }}
    render={({ width, depth }) => {
      const x = width / 10
      const y = depth / 6
      return (
        <Page width={px(800)} height={px(544)} font-size={px(18)} color={slate}>
          <Group>
            <Text pos={[0.075, 0.06]} anchor={["start", "center"]} font-size={px(24)} font-weight={bold}>
              Studio plan
            </Text>
            <Text pos={[0.925, 0.06]} anchor={["end", "center"]} font-family={mono}>60 m²</Text>
            <Group pos={[0.5, 0.5]} width={px(680)} height={px(408)} stroke={slate}>
              <Room name="Workshop" color={blue} x={0} y={0} w={x} h={1} />
              <Room name="Office" color={yellow} x={x} y={0} w={1 - x} h={y} />
              <Room name="Meeting" color={green} x={x} y={y} w={1 - x} h={1 - y} />
              <Rect
                id="horizontal wall" pos={[x, y]} anchor={["start", "center"]}
                width={1 - x} height={px(4)} fill={slate} stroke={none}
                handle={([, v]) => ({ depth: 6 * v })}
              />
              <Rect
                id="vertical wall" pos={[x, 0.5]}
                width={px(4)} height={1} fill={slate} stroke={none}
                handle={([u]) => ({ width: 10 * u })}
              />
              <Rect fill={none} stroke-width={px(6)} />
              <Text pos={[x / 2, 1.08]}>{`${width.toFixed(1)} m`}</Text>
              <Text pos={[(1 + x) / 2, 1.08]}>{`${(10 - width).toFixed(1)} m`}</Text>
              <Text pos={[1.045, y / 2]}>{`${depth.toFixed(1)} m`}</Text>
              <Text pos={[1.045, (1 + y) / 2]}>{`${(6 - depth).toFixed(1)} m`}</Text>
            </Group>
          </Group>
        </Page>
      )
    }}
  />
)
