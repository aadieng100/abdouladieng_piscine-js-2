const ionOut = (str) => {
    const ionReg = /\w*(t)ion/g
    let tab = str.match(ionReg)
    return (tab !== null) ? tab.map( match => match.slice(0, -3)) : []
}