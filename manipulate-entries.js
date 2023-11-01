const filterEntries = (obj, fn) => {
    let objToArrs = Object.entries(obj)
    let res = {}
    objToArrs.forEach(arr => {
        if (fn(arr)) {
            res[arr[0]] = arr[1]
        }
    });
    return res
}

const mapEntries = (obj, fn) => {
    let objToArrs = Object.entries(obj)
    let res = {}
    objToArrs.forEach(arr => {
        arr = fn(arr)
        res[arr[0]] = arr[1]
    });
    return res
}

const reduceEntries = (obj, fn) => {
    let objToArrs = Object.entries(obj)
    return objToArrs.reduce(fn,'')
}

const filterEntrie = ([k, v]) => {
    let calPerCent = nutritionDB[k]['calories']
    let res = (v*calPerCent)/100
    if (res < 300 && k !== 'orange') {
        return Object.fromEntries([k, v].entries())
    }
}

const reduceEntrie = ([k, v], element = 'calories') => {
    let calPerCent = nutritionDB[k][element]
    let res = (v*calPerCent)/100
    let result = parseFloat(res.toFixed(1))
    const chiffreApresVirgule = result.toString().split('.')[1];
    if (chiffreApresVirgule && parseInt(chiffreApresVirgule) === 0) {
        return parseInt(result); 
    } else {
        return res;
    }
}

const totalCalories = (obj) => {
    let objToTabs = Object.entries(obj)
    let res = objToTabs.reduce((acc, curTab) => acc + reduceEntrie(curTab), 0)
    return parseFloat(res.toFixed(1))
}

const lowCarbs = (obj) => {
    let objToTabs = Object.entries(obj)
    let filterRes = objToTabs.filter((tab) => filterEntrie(tab))
    let res = {}
    filterRes.forEach(result => {
        res[result[0]] = result[1]
    })
    return res
}

const cartTotal = (obj) => {
    let objToTabs = Object.entries(obj)
    let res = {}
    for (let tab of objToTabs) {
        res[tab[0]] = mapEntrie(tab)
    }
    return res
}

const mapEntrie = ([k, v]) => {
    let obj = {}
    obj.calories = reduceEntrie([k,v], 'calories')
    obj.protein = parseFloat((reduceEntrie([k,v], 'protein')).toFixed(3))
    obj.carbs = reduceEntrie([k,v], 'carbs')
    obj.sugar = reduceEntrie([k,v], 'sugar')
    obj.fiber = reduceEntrie([k,v], 'fiber')
    obj.fat = parseFloat((reduceEntrie([k,v], 'fat')).toFixed(3))
    return obj
}






