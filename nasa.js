const nasa = (n) => {
    let res = []
    for (let i = 1 ; i <= n ; i++) {
        if (i%3 === 0 && i%5 === 0) {
            res.push("NASA")
            continue
        }
        if (i%3 === 0) {
            res.push("NA")
            continue
        }
        if (i%5 === 0) {
            res.push("SA")
            continue
        }
        res.push(''+i)
    }
    return res.join(" ")
}

console.log(nasa(15))