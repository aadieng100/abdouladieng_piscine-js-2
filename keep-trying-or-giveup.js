const retry = (count, callback) => (...args) => callback(...args).catch(error => {
    if (count !== 0) return retry(count - 1, callback)(...args)
    throw error
})

const timeout = (delay, callback) => (...args) => {
    let resolveTime = new Promise(( _, reject) => {
        setTimeout(() => {
            reject(new Error('timeout'))
        }, delay)
    })
    
    let theCallBack = callback(...args)
    return Promise.race([resolveTime, theCallBack])
}