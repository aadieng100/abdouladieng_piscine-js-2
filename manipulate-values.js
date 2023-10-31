const map = (arr, fn) => {
    let result = []
    for (let i = 0 ; i < arr.length ; i++) {
        result.push(fn(arr[i], i , arr))
    }
    return result
}

const filter = (obj, fn) => {
    let keys = Object.keys(obj)
    let values = Object.values(obj)
    let res = {}
    for (let i = 0 ; i < values.length ; i++) {
        if (fn(values[i], i, values)) {
            res[keys[i]] = values[i]
        }
    }
    return res
}

const reduce = (arr, fn, acc = 0) => {
    for (let i = 0 ; i < arr.length ; i++) {
        acc = fn(acc, arr[i])
    }
    return acc
}

const filterValues = (obj, fn) => filter(obj, fn)

const mapValues = (obj, fn) => {
    let keys = Object.keys(obj)
    let values = Object.values(obj)
    let res = map(values, fn)
    return keys.reduce((acc, key, index) => {
        acc[key] = res[index]
        return acc
    },{})
}

const reduceValues = (obj, fn, initialValue) => reduce(Object.values(obj), fn, initialValue)


console.log(reduceValues({ a: 1, b: 2, c: 3 }, (acc, cr) => acc + cr, 3))