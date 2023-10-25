const citiesOnly = (arr) => arr.map(obj => obj.city)

const upperCasingStates = (arr) => arr.map(str => toUpSplitted(str.split(" ")) )
const toUpSplitted = (arr) => (arr.map(str => str[0].toUpperCase() + (str.slice(1)).toLowerCase()).join(" "))

const fahrenheitToCelsius = (arr) => arr.map(temp => toC(temp.split("°")))
const toC = (arr) => {
    if( arr[1] === 'F') {
        return Math.floor((parseInt(arr[0]) - 32) * (5 / 9)) + '°C'
    }
    return arr[0]
}

var TrimpSpaceReg = /\s*/g
const trimTemp = (obj) => obj.map(element => {element.temperature = element.temperature.replace(TrimpSpaceReg, '') 
   return element })

const tempForecasts = (arr) => arr.map(obj => tempForecast(Object.values(obj))) 
const tempForecast = (values) => {
    let temp = values[1].replace(TrimpSpaceReg, '')
    let temperature = toCelsius(temp.split("°"))
    let country = upperCasingStates([values[2]])
    return `${temperature} in ${values[0]}, ${country[0]}`
}
const toCelsius = (arr) => Math.floor((parseInt(arr[0]) - 32) * (5 / 9)) + '°Celsius'
