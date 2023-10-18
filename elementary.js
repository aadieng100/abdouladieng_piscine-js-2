const multiply = (a,b) => b > 1 ? a + multiply(a, b-1) : a
// console.log(multiply(10, 3))