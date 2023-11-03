const flags = (obj) => {
    let t = Object.keys(obj)
    if (t.length === 0) {
        return { alias: { h: 'help' }, description: '' }
    }
    let newObj = {}
    newObj.alias = {}
    newObj.description = []
    let tabEntries = Object.entries(obj)
    if(obj.hasOwnProperty('help')) {
        let lastEntrie = tabEntries[tabEntries.length-1]
        tabEntries = tabEntries.slice(0, -1)
        newObj.alias.h = 'help'
        tabEntries.forEach(tab => {
            newObj.alias[tab[0][0]] = tab[0]
        })
        lastEntrie[1].forEach(element => {
            let str = `-${element[0]} --${element}: ${obj[element]}`
            newObj.description.push(str)
        })
        if (newObj.description.length === 1 && typeof newObj.description[0] === 'string') {
            newObj.description = newObj.description[0];
        } else {
            newObj.description = newObj.description.join('\n'); 
        }
    }else{
        newObj.alias.h = 'help'
        tabEntries.forEach(tab => {
            newObj.alias[tab[0][0]] = tab[0]
            let element = tab[0]
            let str = `-${element[0]} --${element}: ${obj[tab[0]]}`
            newObj.description.push(str)
        })
        if (newObj.description.length === 1 && typeof newObj.description[0] === 'string') {
            newObj.description = newObj.description[0];
        } else {
            newObj.description = newObj.description.join('\n'); 
        }
    }
    return newObj
}

// console.log(flags({
//     multiply: 'multiply the values',
//     divide: 'divides the values',
//     // help: ['divide']
//   }
//   ));