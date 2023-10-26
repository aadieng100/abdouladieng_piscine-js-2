const mult2 = (arg1) => (arg2) => arg1*arg2

const add3 = (arg1) => (arg2) => (arg3) => arg1+arg2+arg3

const sub4 = (arg1) => (arg2) => (arg3) => (arg4) => arg1 - (add3(arg2)(arg3)(arg4))

//for understand
// const mult2 = (arg1) => {
//     return function(arg2) {
//         return arg1*arg2
//     }
//