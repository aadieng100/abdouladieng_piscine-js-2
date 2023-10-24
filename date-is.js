const isValid = (date) => !isNaN(date) && date != 0

const isAfter = (date1, date2) => date1 > date2

const isBefore = (date1, date2) => date1 < date2

const isFuture = (date) => {
    return isValid(date) && isAfter(date, Date.now())
}
const isPast = (date) => {
    return isValid(date) && isBefore(date, Date.now())
}