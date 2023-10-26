const adder = (arr, num=0) => arr.reduce((acc, cur) => acc+cur, num)

const sumOrMul = (arr,num=0) => arr.reduce((acc, cur) => {
    let isOdd = (num) => {
        return num%2 !== 0
    }
    return isOdd(cur) ? acc + cur : acc * cur
}, num )

const funcExec = (arr, num=0) => arr.reduce((acc, cur) => {
    return cur(acc)
}, num)