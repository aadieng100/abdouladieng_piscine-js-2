const chunckStr = (str) => {
    let lenStr = str.length
    let middleStr = Math.ceil(lenStr/2)
    let firstPart = str.slice(0, middleStr)
    let secondPart = str.slice(middleStr)
    return secondPart.concat(firstPart)
}

let str = process.argv[2]
let tabStr = str.split(' ')
let finalStr = (tabStr.map(element => element = chunckStr(element))).join(' ')
console.log(finalStr);



