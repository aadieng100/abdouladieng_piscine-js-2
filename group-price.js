const groupPrice = (str) => {
    let res = [], tab = []
    const regExp = /(USD|\$)\d+(\.\d+)?/g
    let all = str.match(regExp)
    if (all !== null) {
        for (let elem of all) {
            let reg1 = /\d+/g
            let tabReg1 = elem.match(reg1)
            if (tabReg1.length === 1) {
                tab.push(elem); tab.push(tabReg1[0])
            }else if (tabReg1.length === 2) {
                tab.push(elem); tab.push(tabReg1[0]); tab.push(tabReg1[1])
            }
            if (tab.length !== 0) {
                res.push(tab)
            }
            tab = []
        }
    } 
    return all !== null ? res : []
}