const multiply = (a, b) => {
    let signA = Math.sign(a), signB = Math.sign(b), res = 0, second = Math.abs(b), first = Math.abs(a);
    if (a === 0 || b === 0) {
        return 0
    }
    if (a === 1) {
        return b
    }
    if (b === 1) {
        return a
    }
    for (let i = 0 ; i < second ; i++) {
        res += first
    }
    if (signA !== signB) {
        return -res
    }
    return res
}

const divide = (a,b) => {
    let signA = Math.sign(a), signB = Math.sign(b), res = 0, second = Math.abs(b), first = Math.abs(a);
    if (a === 0 || first < second) {
        return 0
    }
    if (a === 1 && b === 1) {
        return 1
    }
    if (b === 0){
        if (signA === -1) {
            return -Infinity
        }else{
            return Infinity
        }
    }
    let c = 0
    for (let i = 0 ; i < second ; i++) {
        c = first - Math.abs(b)
        if (c >= 0) {
            res++
        }else{
            break
        }
        first -= Math.abs(b)
    }
    if (signA !== signB) {
        return -res
    }
    return res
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