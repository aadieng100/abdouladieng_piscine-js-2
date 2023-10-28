export const generateLetters = () => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let nInterval
    let nbrDiv = 0
    let fSize = 11
    let fWeigth = 300
    const createDiv = () => {
        nbrDiv++
        let divs = document.createElement('div')
        divs.id = `${nbrDiv}`
        if (nbrDiv >= 2) {
            divs.style.fontSize = fSize + 'px'
            fSize++
        }
        if (nbrDiv <= 40) {
            divs.style.fontWeight = fWeigth + 'px'
        }else if (nbrDiv <= 80) {
            divs.style.fontWeight = (fWeigth + 100) + 'px' 
        }else{
            divs.style.fontWeight = (fWeigth*2) + 'px' 
        }
        let randomIndex = Math.floor(Math.random()*alphabet.length)
        divs.textContent = alphabet[randomIndex]
        if (nbrDiv>=120) {
            clearInterval(nInterval)
        }
        document.body.append(divs)
    }
    nInterval = setInterval(createDiv,0)
}