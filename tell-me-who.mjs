import { readdir } from 'node:fs/promises';

let arg = process.argv[2] // || process.cwd()
await readdir(arg)
    .then(files => {
        let tabNames = files.map((nam) => nam.split('.json').join(''))
        let namesFirstnames = tabNames.map((nam) => {
            let tabNaFiNa = (nam.split('_')).reverse()
            return tabNaFiNa.join(' ')
        })
        return namesFirstnames.sort()
    })
    .then(namesFirstnames => {
        namesFirstnames.forEach((nFn, i) => {
            console.log(`${i+=1}. ${nFn}`);
        })
    })
    .catch(err => console.log(err))