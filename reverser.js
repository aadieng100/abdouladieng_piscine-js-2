const reverse = (arr) => {
    let res = []
    for (let i = arr.length-1 ; i >= 0 ; i--) {
        res.push(arr[i])
    }
    if (!Array.isArray(arr)) {
        return res.join("")
    }
    return res
}

