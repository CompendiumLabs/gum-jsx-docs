// Automatic ranking, a titled cluster, a measured edge label, and an outer skip corridor.
<Box font-size={px(17)} padding={em(1)}>
  <Flow direction="v" gap={em(1.1)} rank-gap={em(2.1)} stroke={slate} stroke-width={px(1.75)}>
    <Node id="input" border-color={blue} background={white}>
      Input tokens
    </Node>
    <Cluster
      id="block" title="Transformer block"
      title-color={blue} border-color={blue} background="#f5f9ff"
    >
      <Node id="attn" border-color={blue} background={white}>
        Self-attention
      </Node>
      <Node id="ffn" border-color={green} background={white}>
        Feed-forward
      </Node>
    </Cluster>
    <Node id="output" border-color={slate} background={white}>
      Logits
    </Node>
    <Edge start="input" end="attn" label="embed" />
    <Edge start="attn" end="ffn" />
    <Edge start="ffn" end="output" />
    <Edge
      start="input" end="output" side="right"
      stroke={blue} stroke-dasharray={[px(5), px(4)]} label="residual"
    />
  </Flow>
</Box>
