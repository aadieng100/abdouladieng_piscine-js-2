const map = (arr, fn) => {
    let result = []
    for (let i = 0 ; i < arr.length ; i++) {
        result.push(fn(arr[i], i , arr))
    }
    return result
}

const flatMap = (arr, fn) => {
    let result = []
    let temp = map(arr,fn)
    for (let i = 0 ;  i < temp.length ; i++) {
        if (Array.isArray(temp[i])) {
            result = [...result, ...temp[i]]
            continue
        }
        result.push(temp[i])
    }
    return result
}