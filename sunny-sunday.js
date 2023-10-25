const sunnySunday = (date) => {
    let days = ["Monday", "Tuesday","Wednesday", "Thursday", "Friday", "Saturday"]
    let firstDay = new Date('0001-01-01'), oneDayMilli = 86400000
    let passedDays = (date - firstDay)/oneDayMilli
    return days[passedDays%6]
}