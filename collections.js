const arrToSet = (arg) => new Set(arg)
const arrToStr = (arg) => arg.join("")
const setToArr = (arg) => [...arg] // Array.From(arg)
const setToStr = (arg) => [...arg].join("")
const strToArr = (arg) => arg.split("")
const strToSet = (arg) => new Set(arg.split(""))
const mapToObj = (arg) => Object.fromEntries(arg)
const objToArr = (arg) => Object.values(arg)
const objToMap = (arg) => new Map(Object.entries(arg))
const arrToObj = (arg) => {
    const Obj = {}
    for (let i = 0 ; i < arg.length; i++) {
        Obj[''+i] = arg[i]
    }
    return Obj
}
const strToObj = (arg) => {
    const Obj = {}
    for (let i = 0 ; i < arg.length; i++) {
        Obj[''+i] = arg[i]
    }
    return Obj
}

const superTypeOf = (arg) => {
    if (arg instanceof Map) {
        return 'Map'
    }
    if (arg instanceof Set) {
        return 'Set'
    }
    if (arg !== null && typeof arg === 'object' && !Array.isArray(arg)) {
        return 'Object'
    }
    if ((typeof arg) === 'string') {
        return 'String'
    }
    if ((typeof arg) === 'number') {
        return 'Number'
    }
    if (Number.isNaN(arg)) {
        return 'Number'
    }
    if (Array.isArray(arg)) {
        return 'Array'
    }
    if (arg === null) {
        return 'null'
    }
    if ((typeof arg) === 'undefined'){
        return 'undefined'
    }
    if ((typeof arg) === 'function') {
        return 'Function'
    }
}