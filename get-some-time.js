function firstDayWeek(week, year) {
    const janFirstDay = new Date(year, 0, 1)
    if (week === 1) {
        return `${janFirstDay.getDate().toString().padStart(2, '0')}-${(janFirstDay.getMonth() + 1).toString().padStart(2, '0')}-${janFirstDay.getFullYear()}`
    }
    const firstDay = new Date(janFirstDay)
    firstDay.setDate(firstDay.getDate()+ (week-1) * 7)
    let weekDay = firstDay.getDay()
    weekDay === 0 ? weekDay = 6 : weekDay--
    if (weekDay !== 1) {
        firstDay.setDate(firstDay.getDate()- weekDay)
    }
    return `${firstDay.getDate().toString().padStart(2, '0')}-${(firstDay.getMonth() + 1).toString().padStart(2, '0')}-${year}`
}