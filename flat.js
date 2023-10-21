const ft = (arr, deep = 1) => {
    let res = []
    for (let i = 0 ; i < arr.length ; i++) {
        if (Array.isArray(arr[i])) {
            if (deep > 0) {
                let tab = ft(arr[i], deep-1)
                for (let j = 0 ; j < tab.length ; j++) {
                    res.push(tab[j])
                }
                continue
            }
            res.push(arr[i])
        }else{
            res.push(arr[i])
        }
    }
    return res

}

const flat = (arr, deep) => {
    return ft(arr, deep)
}
// console.log(flat([1, [2, [3]]]))
