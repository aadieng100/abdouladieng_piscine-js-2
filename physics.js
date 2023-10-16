const getAcceleration = (obj) => {
    if (obj !== null && typeof obj === 'object' && !Array.isArray(obj)) {
        if ((typeof obj[f] !== 'undefined') && (typeof obj[m] !== 'undefined')) {
            return obj[f]/obj[m]
        }
        if ((typeof obj[Δv] !== 'undefined') && (typeof (obj[Δt]) !== 'undefined')) {
            return obj[Δv]/obj[Δt]
        }
        if ((typeof obj[d] !== 'undefined') && (typeof (obj[t]) !== 'undefined')) {
            return (2*obj[d])/(obj[t]^2)
        }
    }
    return "impossible"
}