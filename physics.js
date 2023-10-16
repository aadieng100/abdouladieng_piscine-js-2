const getAcceleration = (obj) => {
    if (obj !== null && typeof obj === 'object' && !Array.isArray(obj)) {
        if (isFinite(obj[f]) && isFinite(obj[m])) {
            return obj[f]/obj[m]
        }
        if (isFinite(obj[Δv]) && isFinite(obj[Δt])) {
            return obj[Δv]/obj[Δt]
        }
        if (isFinite(obj[d]) && isFinite(obj[t])) {
            return (2*obj[d])/(obj[t]^2)
        }
    }
    return "impossible"
}