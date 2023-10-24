const isLeapYear = (date) => (date.getFullYear() % 4 === 0 && date.getFullYear() % 100 !== 0) || (date.getFullYear() % 400 === 0)

const countLeapYears = (date) => {
    let firstYear = new Date('0002-01-01')
    let givenYear = date.getFullYear()
    console.log(firstYear)
    let LeapYear = 0
    for (let i = 1 ; i < givenYear ; i++) {
        if (isLeapYear(firstYear)) {
            LeapYear++
        }
        firstYear.setFullYear(firstYear.getFullYear()+1)
    }
    return LeapYear
}