const blockChain = (data, prev={index: 0, hash: '0'}) => {
  const hash = hashCode(JSON.stringify(prev.index) + JSON.stringify(prev.hash) + JSON.stringify(data))
  const block = {index: prev.index++, hash: hash, data: data, prev: prev}
  block.chain = (data) => blockChain(data)
  return block
}