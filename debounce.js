const debounce = (fn, duration) => {
    let timer = null
    return function(...args) {
        if(timer) {
            clearTimeout(timer)
            timer = null
        }
        timer = setTimeout(()=> {
            fn(...args)
        }, duration)
    }
}

const opDebounce = (fn, duration, obj={}) => {
    let lead = false
    if ('leading' in obj) lead = obj.leading
    let timer = null
    return function (...args) {
        let CallFn = lead && !timer
        if (timer) {
            clearTimeout(timer)
            timer = null
        }
        if (CallFn) {
            fn(...args)
        }
        timer = setTimeout(() => {
            timer = null
            if (!lead) {
                fn(...args)
            }
        }, duration)
    }
}
