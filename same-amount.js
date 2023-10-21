const sameAmount = (str, reg1, reg2) => {
    reg1 = new RegExp(reg1, 'g')
    reg2 = new RegExp(reg2, 'g')
    let first = str.match(reg1)
    let second = str.match(reg2)
    if (first === null) {
        first = []
    }
    if (second === null) {
        second = []
    }
    return first.length === second.length
}