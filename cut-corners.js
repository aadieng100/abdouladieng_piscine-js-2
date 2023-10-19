const round = (num) => {
    let dec = modulo(num,1)
    if (num >= 0) {
        let nbr = num - dec
        if (dec >= 0.5) {
            return nbr+1
        }
        return nbr
    }else{
        let nbr = num - dec
        if (dec < -0.5) {
            return nbr-1
        }
        return nbr
    }
}

const floor = (num) => {
    if (num === 0) {
        return 0
    }
    let dec = modulo(num,1)
    if (num >= 0) {
        let nbr = num - dec
        return nbr
    }else{
        let nbr = num - dec
        if (dec > -0.9) {
            return nbr-1
        }
        return nbr
    }
}

const trunc = (num) => {
    if (num === 0) {
        return 0
    }
    if (num >= 0xfffffffff) {
        return trunc(num-0xfffffffff) + 0xfffffffff
    }
    let dec = modulo(num,1)
    if (num >= 0) {
        return num - dec
    }
    return (num-dec)
}

const ceil = (num) => {
    let dec = modulo(num,1)
    if (dec != 0) {
        if (num >= 0) {
            return 1 +(num - dec)
        }else{
            return (num - dec)
        }
    }
    return num
}

const modulo = (a,b) => {
    let signA = Math.sign(a), signB = Math.sign(b), res = 0, first = Math.abs(a), second = Math.abs(b);
    if (a===0) {
        return b
    }
    if (b === 0){
        if (signA === -1) {
            return -Infinity
        }else{
            return Infinity
        }
    }
    if (a === b) {
        return 0
    }
    if (first < second) {
        if (signA === signB) {
            return first
        }else{
            return -first
        }
    }
    for (let i = 0 ; i < first ; i++) {
        if (second + Math.abs(b) <= first) {
            second+= Math.abs(b)
        }else{
            res = first - second
            break
        }
    }
    if (signA === -1) {
        return -res
    }
    return res
}