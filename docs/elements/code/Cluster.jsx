// Horizontal flow across two clustered stages with a feedback edge.
<Box font-size={px(16)} padding={em(1)}>
  <Flow direction="h" gap={em(1)} rank-gap={em(2.4)} stroke={slate} stroke-width={px(1.6)}>
    <Cluster
      title="Consensus" title-color={blue}
      border-color={blue} background="#f4f8ff"
    >
      <Node id="leader" border-color={blue} background={white}>Leader</Node>
      <Node id="quorum" border-color={blue} background={white}>Quorum</Node>
    </Cluster>
    <Cluster
      title="Storage" title-color={green}
      border-color={green} background="#f3fbf6"
    >
      <Node id="wal" border-color={green} background={white}>Memtable</Node>
      <Node id="sst" border-color={green} background={white}>SSTables</Node>
    </Cluster>
    <Edge start="leader" end="quorum" label="replicate" />
    <Edge start="quorum" end="leader" stroke-dasharray={[px(4), px(3)]} label="ack" />
    <Edge start="leader" end="wal" />
    <Edge start="wal" end="sst" label="flush" />
  </Flow>
</Box>
