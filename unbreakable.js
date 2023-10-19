const split = (str, sep) => {
    let s = ""
    let arr = []
    if (sep === '') {
        for (let i = 0 ; i < str.length ; i++) {
            arr.push(str[i])
        }
        return arr
    }
    let l = sep.length
    if (str.slice(((str.length-1)-sep), (str.length-1)) !== sep){
        str += sep
    }
    for (let i = 0 ; i < str.length ; i++) {
        if (str.slice(i, i+l) === sep) {
            arr.push(s)
            i += l-1
            s = ""
        }else{
            s+= str[i]
        }
        if ((i === str.length-1) && str.slice(((str.length-1)-sep), (str.length-1)) && s !== "") {
            arr.push(s)
        }
    }
    return arr
}

const join = (arr, sep) => {
    let s = ""
    for (let i = 0 ; i < arr.length; i++) {
        s += arr[i]
        if (i < arr.length-1) {
            s += sep
        }
    }
    return s
}