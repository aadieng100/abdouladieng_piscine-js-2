const addWeek = (date) => {
    let days = ["Monday", "Tuesday","Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    let newDays = [...days, ...days.map(day => "second" + day)]
    let firstDay = new Date('0001-01-01'), oneDayMilli = 86400000
    let passedDays = (date - firstDay)/oneDayMilli
    return newDays[passedDays%14]
}

const timeTravel = (obj) => {
    let day = new Date(obj.date)
    day.setHours(obj.hour)
    day.setMinutes(obj.minute)
    day.setSeconds(obj.second)
    return day
}