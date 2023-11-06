import {writeFile} from 'fs/promises'

const chunckStr = (str) => {
    let middleStr = Math.ceil(str.length/2)
    return str.slice(middleStr).concat(str.slice(0, middleStr))
}

let finalStr = ((process.argv[2].split(' ')).map(element => element = chunckStr(element))).join(' ')

const createFile = async (str) => {
     return await writeFile('verydisco-forever.txt',str)
    .then((file) => file)
    .catch((error) => error) 
}

await createFile(finalStr)
