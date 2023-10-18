const indexOf = (arr, val, val1 = 0) => {
    for (let i = val1 ; i < arr.length ; i++) {
        if (arr[i] === val) {
            return i
        }
    }
    return -1
}

const lastIndexOf = (arr, val, val1 = -1) => {
    let res = -1
    if (val1 !== -1) {
        for (let i = val1 ; i >= 0 ; i--) {
            if (arr[i] === val) {
                return i
            }
        }
    }else{
        for (let i = 0 ; i < arr.length ; i++) {
            if (arr[i] === val) {
                res = i
            }
        }
    }
    return res
}

const includes = (arr, val, val1 = 0) => {
    for (let i = val1 ; i < arr.length ; i++) {
        if (arr[i] === val) {
            return true
        }
    }
    return false
}

// console.log(lastIndexOf([0, 0,'t', 't'], 't', 3))
// const numbers = [2, 5, 9, 2];
// numbers.lastIndexOf(2); // 3
// numbers.lastIndexOf(7); // -1
// numbers.lastIndexOf(2, 3); // 3
// numbers.lastIndexOf(2, 2); // 0
// numbers.lastIndexOf(2, -2); // 0
// numbers.lastIndexOf(2, -1); // 3