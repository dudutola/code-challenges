// Make a function that will return a greeting statement that uses an input; your program should return, "Hello, <name> how are you doing today?".

// [Make sure you type the exact thing I wrote or the program may not execute properly]

/**
 *
 * @param {string} name the person name
 * @returns {string} return a greeting with the person name
 *
 */

function greet(name){
  //your code here
  return `Hello, ${name} how are you doing today?`
}

console.log(greet('Dulce'))

module.exports = {greet};
