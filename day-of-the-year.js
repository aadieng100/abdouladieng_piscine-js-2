const dayOfTheYear = (date) => {
    let day = 1
    let firstDay = new Date(0)
    firstDay.setFullYear(date.getFullYear())
    if (date.getFullYear() != 0) {
        day += Math.round((date-firstDay)/86400000)
    }
    return day
}

console.log(dayOfTheYear(new Date('0001-01-06')))