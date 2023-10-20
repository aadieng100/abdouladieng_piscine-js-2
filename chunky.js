const chunk = (arr, size) => {
    let res = []
    let loop = Math.ceil(parseFloat((arr.length/size).toFixed(1)))
    let add = 0
    for (let i = 0 ; i < loop ; i++) {
        if (add+size < arr.length) {
            res.push(arr.slice(add, add+size))
            add+=size
        }else{
            res.push(arr.slice(add, arr.length))
            return res
        }
    }
    return res
}
