const ionOut = (str) => {
    const ionReg = /\w+(t)ion/g
    let tab = str.match(ionReg)
    let res = []
    if (tab === null) {
        return res
    }
    for (let i = 0 ; i < tab.length ; i++) {
        res.push(tab[i].replace(/ion/, ''))
    }
    return res
}