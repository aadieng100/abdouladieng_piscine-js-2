const build = (nbrBrick) => {
    let nInterval 
    let idBrck = 0
    
    const createBrick = () => {
        let brick = document.createElement('div')
        idBrck++
        brick.id = `brick-${idBrck}`
        if (idBrck % 3 === 2) {
            brick.setAttribute('data-foundation', true)
        }
        if (idBrck >= nbrBrick) {
            clearInterval(nInterval)
        }
        document.body.append(brick)
    }
    nInterval = setInterval(createBrick, 100)
}

const repair = (...idx) => {
    let ids = Array.from(idx)
    ids.forEach(id => {
        let element = document.getElementById(id)
        if (element.hasAttribute('data-foundation')) {
            element.setAttribute('data-repaired', 'in progress')
        }else{
            element.setAttribute('data-repaired', true)
        }
    })
}

const destroy = () => {
    var lastDiv = document.querySelector('div:last-child')
    if (lastDiv) {
        lastDiv.remove()
    }
}


export{build, repair, destroy}