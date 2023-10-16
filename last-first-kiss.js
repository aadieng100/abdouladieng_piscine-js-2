const first = (arg) => arg[0]
const last = (arg) => arg[arg.length-1]
const kiss = (arg) => [first(arg), last(arg)]

let arg = ""
console.log(kiss(arg))