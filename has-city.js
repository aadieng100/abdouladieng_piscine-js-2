const hasCity = (ctr, arr) => (cty) => {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === cty) {
            return `${cty} is a city from ${ctr}`
        }
    }
    return `${cty} is not a city from ${ctr}`
}