import fs from 'fs/promises'
import { readdir } from 'node:fs/promises';
import path, {join} from 'path';

let arg = process.argv[2]

let guestJson = await readdir(arg)
let whoSaidYes = []

for (let guest of guestJson) {
    let content = await fs.readFile(path.join(arg, guest))
    let json = JSON.parse(content)
    if (json.answer === 'yes') {
        whoSaidYes.push(guest)
    }
}

let tabNames = whoSaidYes.map((nam) => nam.split('.json').join(''))

let namesFirstnames = tabNames.map((nam) => {
    let tabNaFiNa = (nam.split('_')).reverse()
    return tabNaFiNa.join(' ')
})

let content = ''

namesFirstnames.sort().forEach((nFn, i) => {
    content += `${i+=1}. ${nFn}\n`
    console.log(`${i+=1}. ${nFn}`);
})

await fs.writeFile('vip.txt',content.slice(0, -1))








