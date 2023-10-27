const currify = func => function currie(...args) {
    if (args.length >= func.length) {
        return func(...args)
    }
    return function(...nextArgs) {
        return currie(...args, ...nextArgs)
    } 
}


// const mult2 = (el1, el2) => el1 * el2
// // console.log(mult2(2, 2)) // result expected 4

// const mult2Curried = currify(mult2)

// console.log(mult2Curried(2)(2)) 