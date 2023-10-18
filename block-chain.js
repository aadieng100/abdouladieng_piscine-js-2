const blockChain = (data, prev={index: 0, hash: '0'}) => {
  let hash = hashCode(JSON.stringify(prev.index) + JSON.stringify(prev.hash) + JSON.stringify(data))
  const chain = (data) => {
    return blockChain(data, prev)
  }
  const block = {index: prev.index++, hash: hash, data: data, prev: prev, chain: chain(data)}
  return block
}


