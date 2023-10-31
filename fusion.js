const fusion = (obj1, obj2) => {
    let lenObj1 = (Object.keys(obj1)).length, lenObj2 = (Object.keys(obj2)).length
    if (lenObj2 > lenObj1) {
        let temp = obj1
        obj1 = obj2
        obj2 = temp
        return fusion1(obj1, obj2, true)
    }
    return fusion1(obj1, obj2)
}

const fusion1 = (obj1, obj2, inverse = false) => {    
    for (let key1 in obj1) {
        for (let key2 in obj2) {
            if (key1 == key2) {
                if (!Array.isArray(obj2[key2]) && obj2[key2] instanceof Object &&
                 !Array.isArray(obj1[key1]) && obj1[key1] instanceof Object){
                    fusion1(obj1[key1], obj2[key2], inverse)
                }else if (Array.isArray(obj2[key2]) && Array.isArray(obj1[key1])) {
                    if(!inverse)obj1[key1] = obj1[key1].concat(obj2[key2])
                    else obj1[key1] = (obj2[key2]).concat(obj1[key1])
                }else if(typeof obj1[key1] === 'string' && typeof obj2[key2] === 'string') {
                    if(!inverse) obj1[key1] = `${obj1[key1]} ${(obj2[key2])}`
                    else obj1[key1] = `${(obj2[key2])} ${obj1[key1]}`
                }else if(typeof obj1[key1] === 'number' && typeof obj2[key2] === 'number') {
                    obj1[key1] += obj2[key2]
                }else{
                    if(!inverse) obj1[key1] = obj2[key2] 
                }
            }
        }
    }
    return obj1
}