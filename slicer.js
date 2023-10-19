const slice = (arr, begin, end) => {
    let res = []
    if (begin === undefined) {
        return arr
    }
    if (end === undefined) {
        if (begin >= 0) {
            for (let i = begin ; i < arr.length; i++) {
                res.push(arr[i])
            }
        }else{
            for (let i = arr.length+begin ; i < arr.length; i++) {
                res.push(arr[i])
            }
        }
    }else{
        if (end >= 0 && begin >= 0) {
            for (let i = begin ; i < end; i++) {
                res.push(arr[i])
            }
        }
        if (end < 0 && begin >= 0) {
            for (let i = begin ; i < arr.length+end; i++) {
                res.push(arr[i])
            }
        }
        if (end < 0 && begin < 0) {
            for (let i = arr.length+begin ; i < arr.length+end; i++) {
                res.push(arr[i])
            }
        }
    }
    if (!Array.isArray(arr)) {
        return res.join("")
    }
    return res
}

console.log(slice('abcdef', -2))