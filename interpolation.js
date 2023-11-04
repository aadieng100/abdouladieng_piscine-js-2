const interpolation = (obj) => {
    let { step, start, end, callback, duration} = obj

    let x = (end-start) / step

    let y = duration / step

    let count = 1

    let current = start

    let timer = setInterval(() => {

        if (count <= step) {

            callback([current, y*count])

            current += x

            count++

        }else{

            clearInterval(timer)

        }

    }, y)
}