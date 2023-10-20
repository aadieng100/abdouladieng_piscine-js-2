const get = (src, path) => {
    let arg = path.split('.')
    for (const element of arg) {
        if (src[element] === undefined) return undefined
        src = src[element]
    }
    return src
}

console.log(get({ key: 'value' }, 'nx'))