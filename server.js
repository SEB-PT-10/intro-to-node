const colors = require('colors')
const getWelcomeMessage = require('./messages')

// console.log(typeof colors)

// use the green function on my string
console.log(colors.red.underline('Server is running'))

console.log(colors.yellow(getWelcomeMessage()))