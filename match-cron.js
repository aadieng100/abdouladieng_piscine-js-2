const matchCron = (cron, date) => {
    let tab = cron.split(" ")
    let nbrInt = 0, match = 0 
    let tabDate = []
    tabDate.push(date.getMinutes(), date.getHours(), date.getDate(), date.getMonth()+1, date.getDay())
    for (let i = 0 ; i < tab.length; i++) {
        if (tab[i] !== '*') {
            nbrInt++
            if (tab[i] == tabDate[i]) {
                match++
            }
        }
    }
    return nbrInt === match
}