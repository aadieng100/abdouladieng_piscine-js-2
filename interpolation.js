const interpolation = (obj) => {
    let { step, start, end, callback, duration} = obj

    let x = (end-start) / step

    let y = duration / step

    let count = 0

    let current = start

    let timer = setInterval(() => {

        if (count < step) {

            callback([current, y*(count+1)])

            current += x

            count++

        }else{

            clearInterval(timer)

        }

    }, y)
}