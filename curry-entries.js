const defaultCurry = (obj1) => (obj2) => {
    let keys1 = Object.keys(obj1)
    let keys2 = Object.keys(obj2)
    let mergedObject = { ...obj1 }
    keys1.forEach(key1 => {
        if (key1 in obj2) {
            mergedObject[key1] = obj2[key1]
        }
    })
    keys2.forEach(key2 => {
        if (!obj1.hasOwnProperty(key2)) {
            mergedObject[key2] = obj2[key2]
        }
    })
    return mergedObject
}

console.log(defaultCurry({ http: 403, connection: 'close' })({ http: 200 }));

const mapCurry = (fn) => (obj) => {
    let tabKeyVal = Object.entries(obj)
    let finalObj = {}
    tabKeyVal.forEach(tab => {
        tab = fn(tab)
        finalObj[tab[0]] = tab[1]
    })
    return finalObj
}

const filterCurry = (fn) => (obj) => {
    let tabKeyValues = Object.entries(obj)
    let res = {}
    tabKeyValues.forEach(tab => {
        if (fn(tab)) {
            res[tab[0]] = tab[1]
        }
    })
    return res
}

const reduceCurry = (fn) => (obj, acc=0) => {
    let tabKeyValues = Object.entries(obj)
    return tabKeyValues.reduce(fn, acc)
}

const funcFilterReduceScore = (obj, acc=0) => {
    let res = {}
    if ('isForceUser' in obj && obj.isForceUser === true) {
        res.pilotingScore = obj.pilotingScore
        res.shootingScore = obj.shootingScore
    }
    if (Object.keys(res).length !== 0)
        return reduceCurry((acc, [k, v]) => (acc += v))(res, acc)
    return 0
}

const getObjectReduce = (obj, acc = 0) => {
    let tabKeyValues = Object.entries(obj)
    let res = 0
    for (let tab of tabKeyValues) {
        res += funcFilterReduceScore(tab[1], acc)
        acc = 0
    }
    return res
}

const reduceScore = (obj, acc=0) => {
    return getObjectReduce(obj, acc)
}

const getObjectFilter = (obj) => {
    let tabKeyValues = Object.entries(obj)
    let finalObj = {}
    for(let tab of tabKeyValues) {
        if (tab[1]['isForceUser'] === true && tab[1]['shootingScore'] >= 80) {
            finalObj[tab[0]] = tab[1] 
        }
    }
    return finalObj
}
const filterForce = (obj) => getObjectFilter(obj)

const mapAverage = (obj) => {
    let tabKeyValues = Object.entries(obj)
    let finalObj = {}
    tabKeyValues.forEach(tab => {
        tab[1].averageScore = parseFloat(((tab[1]['pilotingScore'] + tab[1]['shootingScore'])/2).toFixed(1))
        let result = tab[1].averageScore
        const chiffreApresVirgule = result.toString().split('.')[1];
        if (chiffreApresVirgule && parseInt(chiffreApresVirgule) === 0) {
            finalObj[tab[0]] = parseInt(result); 
        } else {
            finalObj[tab[0]] = tab[1]
        }
    })
    return finalObj
}

// const personnel = {
//     lukeSkywalker: { id: 5,  pilotingScore: 98, shootingScore: 56, isForceUser: true  },
//     sabineWren:    { id: 82, pilotingScore: 73, shootingScore: 99, isForceUser: false },
//     zebOrellios:   { id: 22, pilotingScore: 20, shootingScore: 59, isForceUser: false },
//     ezraBridger:   { id: 15, pilotingScore: 43, shootingScore: 67, isForceUser: true  },
//     calebDume:     { id: 11, pilotingScore: 71, shootingScore: 85, isForceUser: true  },
// }

// console.log(mapAverage(personnel))


// console.log(reduceScore(personnel, 420))



  