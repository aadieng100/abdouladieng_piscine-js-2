const replica = (...obj) => {
    let tabObjs = [...obj]
    let isIn = false
    tabObjs.forEach(objet => {
        isIn = contientTableau(objet, isIn)
    })
    if (isIn) {
        let res = {}
        tabObjs.reduce((acc, cur) => {
            acc = deepCopy(cur)
            Object.entries(acc).forEach(([key, val]) => {
                res[key] = val
            })
            return res
        },res)
        return res
    }
    let res = tabObjs[0]
    tabObjs = tabObjs.slice(1)
    tabObjs.forEach(objet => {
        let tmp = deepCopy(objet)
        res = fusion(res, tmp)
    })
    return res
}

const deepCopy = (obj) => {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }

    if (obj instanceof RegExp) {
        return new RegExp(obj.source, obj.flags);
    }

    if (obj instanceof Date) {
        return new Date(obj);
    }

    if (Array.isArray(obj)) {
        return obj.map(element => deepCopy(element));
    }

    const newObj = {};
    Object.entries(obj).forEach(([key, value]) => {
        newObj[key] = deepCopy(value);
    });
    return newObj;
};

function fusion(obj1, obj2) {
    let resultat = {};

    for (let key in obj1) {
        if (obj1.hasOwnProperty(key)) {
            resultat[key] = obj1[key];
        }
    }

    for (let key in obj2) {
        if (obj2.hasOwnProperty(key)) {
            if (typeof obj2[key] === 'object' && obj2[key] !== null && resultat[key] && typeof resultat[key] === 'object' && resultat[key] !== null) {
                resultat[key] = fusion(resultat[key], obj2[key]);
            } else {
                resultat[key] = obj2[key];
            }
        }
    }

    return resultat;
}


function contientTableau(objet, isIn) {
    for (let cle in objet) {
        if (objet.hasOwnProperty(cle)) {
            if (Array.isArray(objet[cle])) {
                isIn = true
            } else if (typeof objet[cle] === 'object' && objet[cle] !== null) {
                contientTableau(objet[cle]);
            }
        }
    }
    return isIn
}