function getArchitects() {
    const architects = [...document.getElementsByTagName("a")]
    const nonArchitects = [...document.getElementsByTagName("span")]
    return [architects, nonArchitects]
}

const getClassical = () => {
    const architects = document.getElementsByTagName("a")
    const classicalArchitects = [...architects.getElementsByClassName("classical")]
    const nonClassicalArchitects = [...architects.querySelectorAll('a:not(.classical)')]
    return [classicalArchitects, nonClassicalArchitects]
}

const getActive = () => {
    const architects = document.getElementsByTagName("a")
    const classicalArchitects = architects.getElementsByClassName("classical")
    const activeClassicalArchitects = [...classicalArchitects.getElementsByClassName("active")]
    const nonActiveClassicalArchitects = [...classicalArchitects.querySelectorAll('a:not(.active)')]
    return [activeClassicalArchitects, nonActiveClassicalArchitects]
}

const getBonannoPisano = () => {
    const architects = document.getElementsByTagName("a")
    const classicalArchitects = architects.getElementsByClassName("classical")
    const activeClassicalArchitects = [...classicalArchitects.querySelectorAll("a.classical.active:not(#BonannoPisano)")]
    const BonannoPisano = activeClassicalArchitects.getElementsById("BonannoPisano")
    return [BonannoPisano, activeClassicalArchitects]
}

export {getArchitects, getClassical, getActive, getBonannoPisano}