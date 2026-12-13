// Drag the join to reroute all three connections.
return (
  <Interact
    params={{
      x: { value: 5, min: 3.3, max: 6.7, step: 0.1 },
      y: { value: 3.5, min: 1.8, max: 4.7, step: 0.1 },
    }}
    handles={{ join: ["x", "y"] }}
    render={({ x, y }) => (
      <Page width={px(760)} height={px(420)} font-size={px(20)}>
        <Network
          xlim={[0, 10]} ylim={[0, 6]}
          stroke={slate} stroke-width={px(2)}
        >
          <Edge start="orders" end="join" start-side="right" end-side="left" end-loc={0.25} />
          <Edge start="customers" end="join" start-side="right" end-side="left" end-loc={0.75} />
          <Edge start="join" end="report" start-side="right" end-side="left" />
          <Node id="orders" pos={[1.25, 4.5]} border-color={blue}>
            Orders
          </Node>
          <Node id="customers" pos={[1.25, 1.5]} border-color={blue}>
            Customers
          </Node>
          <Node
            id="join" handle="join" pos={[x, y]} anchor={["center", "start"]}
            padding={em(0.9)} background={slate} border-color={slate} color={white}
          >
            Join
          </Node>
          <Node id="report" pos={[8.75, 3]} border-color={green}>
            Report
          </Node>
        </Network>
      </Page>
    )}
  />
)
