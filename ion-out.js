const ionOut = (str) => {
    const ionReg = /\w*(t)ion/g
    let tab = str.match(ionReg)
    if (tab === null) {
        return []
    }
    return tab.map(match => match.slice(0, -3))
}