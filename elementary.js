const multiply = (a,b) => b <= 0 ? 0 : a + multiply(a, b-1)
console.log(multiply(0, -230))