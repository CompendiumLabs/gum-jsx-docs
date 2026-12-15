// Drag the grid to pan the view. Drag the red point to change the vector.
return (
  <Interact
    params={{
      cx: { value: 0, min: -2, max: 2, step: 0.01 },
      cy: { value: 0, min: -1, max: 1, step: 0.01 },
      x: { value: 2, min: -2.5, max: 2.5, step: 0.01 },
      y: { value: 1, min: -1.5, max: 1.5, step: 0.01 },
    }}
    render={({ cx, cy, x, y }) => (
      <Plot
        xlim={[cx - 5, cx + 5]} ylim={[cy - 3, cy + 3]} grid
        drag={([dx, dy]) => ({ cx: cx - dx, cy: cy - dy })}
      >
        <Line from={[0, 0]} to={[x, y]} stroke={blue} stroke-width={px(4)} />
        <Circle pos={[0, 0]} width={px(10)} fill={slate} stroke={none} />
        <Circle
          pos={[x, y]} handle={["x", "y"]}
          width={px(22)} fill={red} stroke={white} stroke-width={px(2)}
        />
      </Plot>
    )}
  />
)
