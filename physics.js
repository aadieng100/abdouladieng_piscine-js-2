const getAcceleration = (obj) => {
    if (obj !== null && typeof obj === 'object' && !Array.isArray(obj)) {
        if ('f' in obj && 'm' in obj) {
            return obj['f']/obj['m']
        }
        if ('Δv' in obj && 'Δt' in obj ) {
            return obj['Δv']/obj['Δt']
        }
        if ('d' in obj && 't' in obj) {
            return (2*(obj['d'])/((obj['t'])*(obj['t'])))
        }
    }
    return "impossible"
}

// console.log(getAcceleration({ d: 10, t: 2, Δv: 100 }))

// getAcceleration({ d: 10, t: 2, Δv: 100 })