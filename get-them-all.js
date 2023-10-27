function getArchitects() {
    const architects = [...document.getElementsByTagName("a")]
    const nonArchitects = [...document.getElementsByTagName("span")]
    return [architects, nonArchitects]
}

const getClassical = () => {
    const architects = document.getElementsByTagName("a")
    const classicalArchitects = [...architects.getElementsByClassName("classical")]
    const nonClassicalArchitects = [...architects.getElementsByClassName("modern, baroque")]
    return [classicalArchitects, nonClassicalArchitects]
}

const getActive = () => {
    const architects = document.getElementsByTagName("a")
    const classicalArchitects = architects.getElementsByClassName("classical")
    const activeClassicalArchitects = [...classicalArchitects.getElementsByClassName("active")]
    const nonActiveClassicalArchitects = [...classicalArchitects.querySelectorAll(':not(.active)')]
    return [activeClassicalArchitects, nonActiveClassicalArchitects]
}

const getBonannoPisano = () => {
    const architects = document.getElementsByTagName("a")
    const classicalArchitects = architects.getElementsByClassName("classical")
    const activeClassicalArchitects = [...classicalArchitects.getElementsByClassName("active")]
    const BonannoPisano = activeClassicalArchitects.getElementsById("BonannoPisano")
    return [BonannoPisano, activeClassicalArchitects]
}

export {getArchitects, getClassical, getActive, getBonannoPisano}