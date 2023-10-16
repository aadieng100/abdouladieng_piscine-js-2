const sign = (arg) => {
    if (arg >= 0) {
        return 1
    }else if (arg < 0) {
        return -1
    }else{
        return 0
    }
}

const sameSign = (arg1, arg2) => (arg1 < 0 && arg2 < 0) || (arg1 >= 0 && arg2 >= 0)