const pick = (obj, strOrArr) => {
    let picked = {}
    if(typeof strOrArr === 'string') strOrArr = [strOrArr]
    let values = Object.values(obj)
    Object.keys(obj).forEach((key, index) => {
        if (strOrArr.includes(key)) {
            picked[key] = values[index]
        }
    })
    return picked
}

const omit = (obj, strOrArr) => {
    if(typeof strOrArr === 'string') strOrArr = [strOrArr]
    return Object.entries(obj).reduce((acc, [key,value]) => {
        if (!strOrArr.includes(key))
            acc[key] = value
        if (acc)
            return acc
    }, {})
}