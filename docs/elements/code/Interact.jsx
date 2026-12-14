// Drag the bob in Studio to change both length and angle.
return (
  <Interact
    params={{
      length: { value: 2, min: 0.5, max: 3 },
      angle: { value: 30, min: -80, max: 80 },
    }}
    render={({ length, angle }) => {
      const a = angle * d2r
      const bob = [length * sin(a), -length * cos(a)]
      return (
        <Graph xlim={[-3.2, 3.2]} ylim={[-3.2, 0.4]} aspect={16 / 9}>
          <Line from={[0, 0]} to={bob} stroke-width={px(2)} />
          <Circle pos={[0, 0]} width={px(8)} fill={slate} />
          <Circle
            pos={bob} width={px(24)} fill={blue} stroke={none}
            handle={([x, y]) => ({
              length: hypot(x, y),
              angle: x || y ? atan2(x, -y) * r2d : angle,
            })}
          />
        </Graph>
      )
    }}
  />
)
