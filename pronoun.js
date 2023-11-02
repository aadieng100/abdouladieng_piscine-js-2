const pronoun = (str) => {

    let tab = str.split(/[^\w+]/gm)

    tab = tab.filter(function(element) {
        // Supprimez les éléments vides, nulls ou undefined
        return element !== "" && element !== " ";
    }).map(word => word.toLowerCase());
    
    let pPronouns = [
        'i',
        'you',
        'he',
        'she',
        'it',
        'they',
        'we'
    ]
    let obj = {}
    let tabCount = [0, 0, 0, 0, 0, 0, 0]
    let tabWords = [[], [], [], [], [], [], []]
    for (let i = 0 ; i < tab.length ; i++) {
        for (let j = 0 ; j < pPronouns.length ; j++) {
            if (tab[i] === pPronouns[j]) {
                if (i+1 < tab.length && !pPronouns.includes(tab[i+1])){
                    tabWords[j].push(tab[i+1])
                    obj[tab[i]] = obj[tab[i]] !== undefined ? obj[tab[i]] : {}
                    obj[tab[i]].word = obj[tab[i]].word
                    obj[tab[i]].word = tabWords[j]
                    tabCount[j] += 1
                    obj[tab[i]].count = obj[tab[i]].count !== undefined ? obj[tab[i]].count : 1
                    obj[tab[i]].count = tabCount[j]
                }else{
                    obj[tab[i]] = obj[tab[i]] !== undefined ? obj[tab[i]] : {}
                    obj[tab[i]].word = obj[tab[i]].word !== undefined ? obj[tab[i]].word : []
                    obj[tab[i]].word = tabWords[j]
                    obj[tab[i]].count = obj[tab[i]].count !== undefined ? obj[tab[i]].count : 0
                    tabCount[j] += 1
                    obj[tab[i]].count = tabCount[j]
                }
            }
        }
    }
    return obj
}

console.log(pronoun('it i it she is gone'));