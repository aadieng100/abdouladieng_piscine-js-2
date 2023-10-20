const get = (src, path) => {
    let arg = path.split('.')
    for (const element of arg) {
        if (src[element] === undefined) return src
        src = src[element]
    }
    return src
}
