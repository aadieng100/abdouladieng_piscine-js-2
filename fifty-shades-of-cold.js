import {colors} from './fifty-shades-of-cold.data.js'

const generateClasses = () => {
    let styles = document.createElement('style');
    let head = document.head;
    colors.forEach(element => {
        let css = `
            .${element} {
                background: ${element};
            }
        `;
        styles.appendChild(document.createTextNode(css));
    });
    head.appendChild(styles);
}

const generateColdShades = () => {
    const clrs = ['aqua', 'blue', 'turquoise', 'green', 'cyan',
        'navy', 'purple'];
    colors.forEach(color => {
        clrs.forEach(clr => {
            if (color.includes(clr)) {
                let dv = document.createElement('div');
                dv.classList.add(color);
                dv.textContent = `${color}`;
                document.body.appendChild(dv);
            }
        })
    });
}

const choseShade = (shade) => {
    let divs = document.querySelectorAll('div')
    divs.forEach(div =>{
        div.classList.replace(div.className, shade);
    });
}

export {generateClasses, generateColdShades, choseShade}