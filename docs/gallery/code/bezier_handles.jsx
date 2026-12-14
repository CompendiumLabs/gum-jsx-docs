// Drag the two control points and vary t to trace a cubic Bézier curve.
const blend = ([x, y], [u, v], t) => [x + t * (u - x), y + t * (v - y)]
const next = (points, t) => points.slice(1).map((p, i) => blend(points[i], p, t))

return (
  <Interact
    params={{
      t: { value: 0.38, min: 0, max: 1, step: 0.01 },
      x1: { value: 2, min: 0, max: 10 },
      y1: { value: 5, min: 0, max: 6 },
      x2: { value: 8, min: 0, max: 10 },
      y2: { value: 1, min: 0, max: 6 },
    }}
    render={({ t, x1, y1, x2, y2 }) => {
      const controls = [[0, 1], [x1, y1], [x2, y2], [10, 5]]
      const a = next(controls, t)
      const b = next(a, t)
      const curve = u => next(next(next(controls, u), u), u)[0]
      return (
        <Page width={px(792)} height={px(504)}>
          <Graph xlim={[-0.5, 10.5]} ylim={[-0.5, 6.5]}>
            <Mesh2D xlim={[0, 10]} ylim={[0, 6]} stroke={lightgray} />
            <Polyline points={controls} fill={none} stroke={gray} stroke-width={px(2)} />
            {[a, b].map((points, i) => (
              <>
                <Polyline points={points} fill={none} stroke={[blue, red][i]} stroke-width={px(2)} />
                <Points points={points} point-size={px(9)} fill={[blue, red][i]} stroke={none} />
              </>
            ))}
            <Polyline points={linspace(0, 1, 129).map(curve)} fill={none} stroke={slate} stroke-width={px(4)} />
            <Points points={controls} point-size={px(12)} fill={slate} stroke={none} />
            <Circle
              pos={controls[1]} width={px(16)} fill={blue} stroke={none}
              handle={["x1", "y1"]}
            />
            <Circle
              pos={controls[2]} width={px(16)} fill={blue} stroke={none}
              handle={["x2", "y2"]}
            />
            <Circle
              pos={curve(t)} width={px(20)} fill={red} stroke={white} stroke-width={px(3)}
              handle={([x, _]) => ({ t: x/10 })}
            />
            <Text pos={[0, 6]} anchor="start" font-family={mono} font-size={px(20)}>
              {`t = ${t.toFixed(2)}`}
            </Text>
          </Graph>
        </Page>
      )
    }}
  />
)
