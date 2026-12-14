// Drag the orange point horizontally to read a value on the curve.
const signal = x => 2 * sin(x) * exp(-x / 8)

return (
  <Interact
    params={{ time: { value: 4.5, min: 0, max: 12, step: 0.1 } }}
    render={({ time }) => {
      const value = signal(time)
      const point = [time, value]
      const side = time < 6 ? "start" : "end"
      return (
        <Page width={px(760)} height={px(460)} font-size={px(18)}>
          <Plot
            title="Damped oscillation" xlabel="Time (s)" ylabel="Amplitude"
            xlim={[0, 12]} ylim={[-2, 2.6]} grid
          >
            <SymLine fy={signal} xlim={[0, 12]} samples={241} stroke={blue} stroke-width={px(3)} />
            <Line from={[time, 1.95]} to={point} stroke={slate} stroke-width={px(1.5)} />
            <TextBox
              pos={[time, 2.5]} anchor={[side, "start"]}
              padding={em(0.35)} background={white} color={slate} font-family={mono}
            >
              {`${time.toFixed(1)} s, ${value.toFixed(2)}`}
            </TextBox>
            <Circle
              pos={point} width={px(15)} fill="#ef702c" stroke={none}
              handle={([x]) => ({ time: x })}
            />
          </Plot>
        </Page>
      )
    }}
  />
)
