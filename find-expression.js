// const add4 = '+4'
// const mul2 = '*2'

const findExpression = (num) => {
    const find = (target, current) => {
        if (current === target) {
            return ''
        }else if (current > target) {
            return undefined
        }else{
            const addFour = find(target, current + 4)
            const mulTwo = find(target, current * 2)
            if (addFour !== undefined) {
                if (current !== target) {
                    return ` ${add4}${addFour}`
                }
                return `${add4}${addFour}`
            }
            if (mulTwo !== undefined) {
                if (current !== target) {
                    return ` ${mul2}${mulTwo}`
                }
                return `${mul2}${mulTwo}`
            }
        }
    }
    const expression = find(num, 1)
    if (expression !== undefined) {
        return `1${expression}`
    }
}

// console.log(findExpression(8))
