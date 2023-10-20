const triangle = (str, num) => {
    let res = "", nbr = 1
    
    for (let i = 0 ; i < num ; i++) {
        for (let j = 0 ; j < nbr ; j++) {
            res += str
        }
        nbr++
        if (i < num-1) {
            res += "\n"
        }
    }
    return res
}

