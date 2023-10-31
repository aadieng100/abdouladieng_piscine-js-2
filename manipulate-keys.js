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
        if (fn(keys[i], i, keys)) {
            res[keys[i]] = values[i]
        }
    }
    return res
}

const reduce = (arr, fn, acc = arr[0]) => {
    let index = 0
    if (acc === arr[0]) {
        index = 1
    }
    for (let i = index ; i < arr.length ; i++) {
        acc = fn(acc, arr[i])
    }
    return acc
}

const filterKeys = (obj, fn) => filter(obj, fn)

const mapKeys = (obj, fn) => {
    let keys = Object.keys(obj)
    let values = Object.values(obj)
    let res = map(keys, fn)
    let result = {}
    for (let i = 0 ; i < res.length ; i++) {
        result[res[i]] = values[i]
    }
    return result
}

const reduceKeys = (obj, fn, acc) => reduce(Object.keys(obj), fn, acc)


const nutrients = { carbohydrates: 12, protein: 20, fat: 5 }

console.log(reduceKeys(nutrients, (acc, cr) => acc.concat(', ', cr)))
// output: carbohydrates, protein, fat