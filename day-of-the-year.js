const dayOfTheYear = (date) => {
    let day = 1
    let firstDay = new Date(0)
    firstDay.setFullYear(date.getFullYear())
    if (date.getMonth() !== 0 || date.getDate() !== 0) {
        day += Math.round(date-firstDay)/86400000
    }
    return day
}