const isLeapYear = (date) => (date.getFullYear() % 4 === 0 && date.getFullYear() % 100 !== 0) || (date.getFullYear() % 400 === 0)

const countLeapYears = (date) => {
    let LeapYear = 0
    date.setFullYear(date.getFullYear()-1)
    while(date.getFullYear() > 0) {
        if (isLeapYear(date)) {
            LeapYear++
        }
        date.setFullYear(date.getFullYear()-1)
    }
    return LeapYear
}

console.log(countLeapYears(new Date('1664-08-09')));