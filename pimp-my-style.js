import { styles } from './pimp-my-style.data.js'

export const pimp = () => {
    let collection = document.querySelector('button')
    var classes = collection.classList
    let lastIndex = classes.length - 1
    if (classes[lastIndex] !== 'unpimp') {
        if (lastIndex < styles.length-1) {
            classes.add(styles[lastIndex])
        }else{
            classes.add(styles[lastIndex])
            classes.toggle('unpimp')
        }
    } else {
        if (lastIndex + 1 > 3)
            classes.remove(classes[lastIndex-1])
        else{
            classes.remove(classes[lastIndex-1])
            classes.toggle('unpimp')
        }
    }
}