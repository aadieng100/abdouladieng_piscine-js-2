const person = {age: 0, country: ""}
const clone1 = {...person}
const clone2 = {...person}
const samePerson = person
person.age += 1
person.country = 'FR'