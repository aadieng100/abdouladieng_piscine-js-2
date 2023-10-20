const pyramid = (str, num) => {
    let res = "", space = " ", nbr = 0, lettre = 1, nSpace = 1;
    for (let j = 0 ; j < num ; j++) {
        nSpace += (2*str.length)
    }
    nSpace /= 2
    nSpace -= (str.length)
    for (let i = 0 ; i < num ; i++) {
        console.log(nSpace)
        res += space.repeat(nSpace)
        nSpace-=str.length
        res += str.repeat(lettre)
        lettre+=2
        if (i < num-1) {
            res += "\n"
        }
    }
    return res
}