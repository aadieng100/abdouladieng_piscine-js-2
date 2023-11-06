import { readFile } from "fs/promises"

let arg = process.argv[2]

const chunckStr = (str) => {
    let middleStr = Math.floor(str.length/2)
    return str.slice(middleStr).concat(str.slice(0, middleStr))
}

const getTextContent = async (arg) => {
    let textFile = ''
    try {
        textFile = await readFile(arg, 'utf8')
    }catch(er){
        throw er
    }
    let tabStr = textFile.split(' ')
    let finalStr = (tabStr.map(element => element = chunckStr(element))).join(' ')
    console.log(finalStr);
}

await getTextContent(arg)


