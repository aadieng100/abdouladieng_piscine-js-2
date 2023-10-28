export const generateLetters = () => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let fSize = 11, fWeigth = 300
    for(let nbrDiv = 1 ; nbrDiv <= 120 ; nbrDiv++) {
        let divs = document.createElement('div')
        divs.id = `${nbrDiv}`
        divs.style.fontSize = fSize + 'px'
        fSize++
        if (nbrDiv <= 40) {divs.style.fontWeight = fWeigth + '' } else if (nbrDiv <= 80) {divs.style.fontWeight = (fWeigth + 100) + ''} else {divs.style.fontWeight = (fWeigth * 2) + ''}
        let randomIndex = Math.floor(Math.random() * alphabet.length)
        divs.textContent = alphabet[randomIndex]
        document.body.append(divs)
    }
}