const flow = (functions) => function(...args) {
    return functions.reduce((result, currentfunc) => {
        if (result instanceof Function) {
            result = result(...args)
        }
        if (currentfunc instanceof Function) {
            result = currentfunc(result)
        }
        return result
    })
}

// const square = (nbr) => nbr * nbr
// const add2Numbers = (nbr1, nbr2) => nbr1 + nbr2

// const flowedFunctions = flow([add2Numbers, square])
// flowedFunctions(2, 3) // -> 25