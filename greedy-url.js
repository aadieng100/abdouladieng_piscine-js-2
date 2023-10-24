const getURL = (str) => {
    let urlReg = /(http|https):\/\/\w+\S+/g
    return str.match(urlReg)
}

const greedyQuery = (str) => {
    let queryReg = /https?:\/\/(www)?(\S+=){3,}\S+/g
    return str.match(queryReg)
}

const notSoGreedy = (str) => {
    let reg = /https?:\/\/(www)?([^=\s]+=){2,3}[^=\s]+(?=\s)/g
    return str.match(reg)
}