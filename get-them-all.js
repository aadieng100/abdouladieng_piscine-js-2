function getArchitects() {
    const architects = [...document.getElementsByTagName("a")]
    const nonArchitects = [...document.getElementsByTagName("span")]
    return [architects, nonArchitects]
}

const getClassical = () => {
    const classicalArchitects = [...document.getElementsByClassName("classical")]
    const nonClassicalArchitects = [...architects.querySelectorAll('a:not(.classical)')]
    return [classicalArchitects, nonClassicalArchitects]
}

const getActive = () => {
    const activeArchitects = [...document.querySelectorAll("a.active")]
    const nonActiveArchitects = [...document.querySelectorAll('a.classical:not(.active)')]
    return [activeArchitects, nonActiveArchitects]
}

const getBonannoPisano = () => {
    const activeClassicalArchitects = [...document.querySelectorAll("a.classical.active:not(#BonannoPisano)")]
    const BonannoPisano = activeClassicalArchitects.getElementsById("BonannoPisano")
    return [BonannoPisano, activeClassicalArchitects]
}

export {getArchitects, getClassical, getActive, getBonannoPisano}