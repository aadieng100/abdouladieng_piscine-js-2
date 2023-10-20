const RNA = (str) => {
    let res = ""
    let first = "GCTA"
    let second = "CGAU"
    for (let i = 0 ; i < str.length ; i++) {
        for (let j = 0 ; j < first.length ; j++) {
            if (str[i] === first[j]) {
                res += second[j]
            }
        }
    }
    return res
}

// for (let i = 0 ; i < str.length ; i++) {
//     if (str[i] === 'G') {
//         res += 'C'
//     }else if (str[i] === 'C') {
//         res += 'G'
//     }else if (str[i] === 'T') {
//         res += 'A'
//     }else if (str[i] === 'A') {
//         res += 'U'
//     }
// }

const DNA = (str) => {
    let res = ""
    let first = "GCTA"
    let second = "CGAU"
    for (let i = 0 ; i < str.length ; i++) {
        for (let j = 0 ; j < first.length ; j++) {
            if (str[i] === second[j]) {
                res += first[j]
            }
        }
    }
    return res
}