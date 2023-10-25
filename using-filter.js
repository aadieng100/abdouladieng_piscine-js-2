const filterShortStateName = (arr) => arr.filter((str) => str.length < 7)

const vowelReg = /^[aeiuo]/i
const filterStartVowel = (arr) => arr.filter((word) => vowelReg.test(word))

const fiveVowelsReg = /[aeiuo]/i
const filter5Vowels = (arr) => {
   return arr.filter((word) => {
        let words = word.split("")
        let matchs = words.filter(letter => {
            if (fiveVowelsReg.test(letter) === true) return letter 
        } )
        if (matchs.length >= 5) return word
    })
}


const reg = /[aeiuo]{5,}/i
const filter1DistinctVowel = (arr) => {
    return arr.filter((word) => {
        const reg = /[aeiou]/ig
        const matchs = word.match(reg)
        let theSet = new Set(matchs.map(match => match.toLowerCase()))
        if (theSet.size === 1) return word 
    })
}


const leastOneVowel = /[aeiuo]/ig
const filter1Vowel = (arr) => arr.filter((word) => leastOneVowel.test(word))
const multiFilter = (arr) => {
    return arr.filter((obj) => {
        if (verify(obj)) return obj
    })
}


const verify = (obj) => {
    let starWithVowel = (filterStartVowel([obj.name])).length
    const haveOneVowel = fiveVowelsReg.test(obj.tag);
    if (obj.capital.length >= 8 && starWithVowel === 0 && 
    haveOneVowel && obj.region !== "South") {
        return true  
    } 
    return false
}