const cutFirst = (str) => str.substring(2)
const cutLast = (str) => str.substring(0,str.length-2)
const cutFirstLast = (str) => {
    str = cutFirst(str)
    str = cutLast(str)
    return str
}
const keepFirst = (str) => str.substring(0,2)
const keepLast = (str) => str.substring(str.length-2)
const keepFirstLast = (str) => (str.length >= 4) ? keepFirst(str) + keepLast(str) : str

console.log(keepFirstLast('abcdef'))