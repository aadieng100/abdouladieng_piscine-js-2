const vowels = /[aeiouAEUIO]/g

const vowelDots = (str) => str.replace(vowels , (match) => match + '.')