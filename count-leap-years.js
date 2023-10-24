const isLeapYear = (date) => (date.getFullYear() % 4 === 0 && date.getFullYear() % 100 !== 0) || (date.getFullYear() % 400 === 0)

const countLeapYears = (date) => {
    let LeapYear = (new Date('0001')).getFullYear() 
    date.setFullYear(date.getFullYear()-1)
    while(date.getFullYear() > 0) {
        if (isLeapYear(date)) {
            LeapYear++
        }
        date.setFullYear(date.getFullYear()-1)
    }
    return LeapYear
}