const tab = [
    10,
    -10,
    20,
    -95,
    15,
    86,
    2,
    3,
    5,
    32,
    33,
    45,
    450,
    950,
    66,
    150,
  ]

  const check1 = (el) => el % 2 === 0
  const check2 = (el, i) => el % 3 === 0 && i % 2 === 0



const filter = (arr, fn) => {
    let result = []
    for (let i = 0 ; i < arr.length ; i++) {
        if (fn(arr[i])) {
            result.push(arr[i])
        }
    }
    return result
}

const reject = (arr, fn) => {
    let result = []
    for (let i = 0 ; i < arr.length ; i++) {
        if (!fn(arr[i])) {
            result.push(arr[i])
        }
    }
    return result
}

const partition = (arr, fn) => {
    return [filter(arr,fn), reject(arr,fn)]
}

console.log(filter(tab,check2));