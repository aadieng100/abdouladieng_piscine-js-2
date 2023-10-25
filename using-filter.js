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
    let haveOneVowel = filter1Vowel([obj.tag]).length
    if (obj.capital.length >= 8 && starWithVowel === 0 && 
    haveOneVowel === 1 && obj.region !== "South") {
        return true  
    } 
    return false
}


// const arr2 =
// [
//     {
//       tag: 'RI',
//       name: 'Rhode Island',
//       capital: 'Providence',
//       region: 'Northeast',
//     },
//     { tag: 'CA', name: 'California', capital: 'Sacramento', region: 'West' },
//         { tag: 'AL', name: 'Alabama', capital: 'Montgomery', region: 'South' },
//         { tag: 'AK', name: 'Alaska', capital: 'Juneau', region: 'West' },
//         { tag: 'AZ', name: 'Arizona', capital: 'Phoenix', region: 'West' },
//       { tag: 'AR', name: 'Arkansas', capital: 'Little Rock', region: 'South' },
//       { tag: 'CO', name: 'Colorado', capital: 'Denver', region: 'West' },
//       {
//         tag: 'CT',
//         name: 'Connecticut',
//         capital: 'Hartford',
//         region: 'Northeast',
//       },
//       { tag: 'DE', name: 'Delaware', capital: 'Dover', region: 'South' },
//       {
//         tag: 'DC',
//         name: 'District Of Columbia',
//         capital: 'Washington',
//         region: 'South',
//       },
//       { tag: 'FL', name: 'Florida', capital: 'Tallahassee', region: 'South' },
//       { tag: 'GA', name: 'Georgia', capital: 'Atlanta', region: 'South' },
//       { tag: 'HI', name: 'Hawaii', capital: 'Honolulu', region: 'West' },
//       { tag: 'ID', name: 'Idaho', capital: 'Boise', region: 'West' },
//       {
//         tag: 'IL',
//         name: 'Illinois',
//         capital: 'Springfield',
//         region: 'Midwest',
//       },
//       {
//         tag: 'IN',
//         name: 'Indiana',
//         capital: 'Indianapolis',
//         region: 'Midwest',
//       },
//       { tag: 'IA', name: 'Iowa', capital: 'Des Moines', region: 'Midwest' },
//       { tag: 'KS', name: 'Kansas', capital: 'Topeka', region: 'Midwest' },
//       { tag: 'KY', name: 'Kentucky', capital: 'Frankfort', region: 'South' },
//       { tag: 'LA', name: 'Louisiana', capital: 'Baton Rouge', region: 'South' },
//       { tag: 'ME', name: 'Maine', capital: 'Augusta', region: 'Northeast' },
//       { tag: 'MD', name: 'Maryland', capital: 'Annapolis', region: 'South' },
//       {
//         tag: 'MA',
//         name: 'Massachusetts',
//         capital: 'Boston',
//         region: 'Northeast',
//       },
//       { tag: 'MI', name: 'Michigan', capital: 'Lansing', region: 'Midwest' },
//       { tag: 'MN', name: 'Minnesota', capital: 'St. Paul', region: 'Midwest' },
//       { tag: 'MS', name: 'Mississippi', capital: 'Jackson', region: 'South' },
//       {
//         tag: 'MO',
//         name: 'Missouri',
//         capital: 'Jefferson City',
//         region: 'Midwest',
//       },
//       { tag: 'MT', name: 'Montana', capital: 'Helena', region: 'West' },
//       { tag: 'NE', name: 'Nebraska', capital: 'Lincoln', region: 'Midwest' },
//       { tag: 'NV', name: 'Nevada', capital: 'Carson City', region: 'West' },
//       {
//         tag: 'NH',
//         name: 'New Hampshire',
//         capital: 'Concord',
//         region: 'Northeast',
//       },
//       {
//         tag: 'NJ',
//         name: 'New Jersey',
//         capital: 'Trenton',
//         region: 'Northeast',
//       },
//       { tag: 'NM', name: 'New Mexico', capital: 'Santa Fe', region: 'West' },
//       { tag: 'NY', name: 'New York', capital: 'Albany', region: 'Northeast' },
//       {
//         tag: 'NC',
//         name: 'North Carolina',
//         capital: 'Raleigh',
//         region: 'South',
//       },
//       {
//         tag: 'ND',
//         name: 'North Dakota',
//         capital: 'Bismarck',
//         region: 'Midwest',
//       },
//       { tag: 'OH', name: 'Ohio', capital: 'Colombus', region: 'Midwest' },
//       {
//         tag: 'OK',
//         name: 'Oklahoma',
//         capital: 'Oklahoma City',
//         region: 'South',
//       },
//       { tag: 'OR', name: 'Oregon', capital: 'Salem', region: 'West' },
//       {
//         tag: 'PA',
//         name: 'Pennsylvania',
//         capital: 'Harrisburg',
//         region: 'Northeast',
//       },
//       {
//         tag: 'SC',
//         name: 'South Carolina',
//         capital: 'Columbia',
//         region: 'South',
//       },
//       { tag: 'SD', name: 'South Dakota', capital: 'Pierre', region: 'Midwest' },
//       { tag: 'TN', name: 'Tennessee', capital: 'Nashville', region: 'South' },
//       { tag: 'TX', name: 'Texas', capital: 'Austin', region: 'South' },
//       { tag: 'UT', name: 'Utah', capital: 'Salt Lake City', region: 'West' },
//       {
//         tag: 'VT',
//         name: 'Vermont',
//         capital: 'Montpelier',
//         region: 'Northeast',
//       },
//       { tag: 'VA', name: 'Virginia', capital: 'Richmond', region: 'South' },
//       { tag: 'WA', name: 'Washington', capital: 'Olympia', region: 'West' },
//       {
//         tag: 'WV',
//         name: 'West Virginia',
//         capital: 'Charleston',
//         region: 'South',
//       },
//       { tag: 'WI', name: 'Wisconsin', capital: 'Madison', region: 'Midwest' },
//       { tag: 'WY', name: 'Wyoming', capital: 'Cheyenne', region: 'West' },
//     ]


//     console.log(multiFilter(arr2))