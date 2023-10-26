const longWords = (arr) => arr.every(element => typeof element === "string" && element.length >= 5)

const oneLongWord = (arr) => arr.some(element => typeof element === "string" && element.length >= 10)

const noLongWords = (arr) => arr.every((element) => typeof element === "string" && element.length < 7)
