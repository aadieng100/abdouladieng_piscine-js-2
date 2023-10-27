const currify = func => function currie(...args) {
    if (args.length >= func.length) {
        return func(...args)
    }
    return function(...nextArgs) {
        return currie(...args, ...nextArgs)
    } 
}
export function getArchitects() {
    const architects = document.getElementsByTagName("a")
    const nonArchitects = document.getElementsByTagName("span")
    return [architects, nonArchitects]
}

export const getClassical = () => {
    const architects = document.getElementsByTagName("a")
    const classicalArchitects = architects.getElementsByClassName("classical")
    const nonClassicalArchitects = architects.getElementsByClassName("modern, baroque")
    return [classicalArchitects, nonClassicalArchitects]
}

export const getActive = () => {
    const architects = document.getElementsByTagName("a")
    const classicalArchitects = architects.getElementsByClassName("classical")
    const activeClassicalArchitects = classicalArchitects.getElementsByClassName("active")
    const nonActiveClassicalArchitects = classicalArchitects.querySelectorAll(':not(.active)')
    return [activeClassicalArchitects, nonActiveClassicalArchitects]
}

export const getBonannoPisano = () => {
    const architects = document.getElementsByTagName("a")
    const classicalArchitects = architects.getElementsByClassName("classical")
    const activeClassicalArchitects = classicalArchitects.getElementsByClassName("active")
    const BonannoPisano = activeClassicalArchitects.getElementsById("BonannoPisano")
    return [BonannoPisano, activeClassicalArchitects]
}

// const mult2 = (el1, el2) => el1 * el2
// // console.log(mult2(2, 2)) // result expected 4

// const mult2Curried = currify(mult2)

// console.log(mult2Curried(2)(2)) 