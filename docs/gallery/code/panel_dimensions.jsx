// Drag the upper right corner. Each data unit represents one centimetre.
return (
  <Interact
    params={{
      width: { value: 110, min: 50, max: 140, step: 1 },
      height: { value: 60, min: 25, max: 80, step: 1 },
    }}
    render={({ width, height }) => (
      <Page width={px(720)} height={px(460)} font-size={px(19)} color={slate}>
        <Graph xlim={[-30, 150]} ylim={[-25, 90]} stroke={slate}>
          <Polygon
            points={[[0, 0], [width, 0], [width, height], [0, height]]}
            fill="#e4f0f7" stroke-width={px(2)}
          />
          <Text pos={[width / 2, height / 2]} font-size={em(1.35)} font-weight={bold}>
            {`${(width * height / 10000).toFixed(3)} m²`}
          </Text>
          {[0, width].map(x => (
            <Line from={[x, -2]} to={[x, -13]} stroke={gray} />
          ))}
          {[0, height].map(y => (
            <Line from={[-2, y]} to={[-12, y]} stroke={gray} />
          ))}
          <Arrow from={[0, -9]} to={[width, -9]} start-head head-size={px(8)} />
          <Arrow from={[-8, 0]} to={[-8, height]} start-head head-size={px(8)} />
          <Text pos={[width / 2, -16]}>{`${width} cm`}</Text>
          <Text pos={[-19, height / 2]}>{`${height} cm`}</Text>
          <Square
            pos={[width, height]} width={px(16)} fill={blue} stroke={white} stroke-width={px(2)}
            handle={["width", "height"]} interactive-only
          />
        </Graph>
      </Page>
    )}
  />
)
