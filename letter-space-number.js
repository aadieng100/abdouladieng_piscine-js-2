const letterSpaceNumber = (str) => {
    let regex = /[a-zA-Z]\s\d\b/g
    if (str.match(regex) !== null) {
        return str.match(regex)
    }
    return []
}