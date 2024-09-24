// Parse-nice-int-from-char-problem

// You ask a small girl,"How old are you?" She always says, "x years old", where x is a random number between 0 and 9.

// Write a program that returns the girl's age (0-9) as an integer.

// Assume the test input string is always a valid string. For example, the test input may be "1 year old" or "5 years old". The first character in the string is always a number.

/**
 * Give the age of a little girl from a string to an integer
 * @param {string} inputString a quote containing the age of the little girl in the format "x years old", where x is between 0 and 9
 * @returns {number} the age of the little girl as an integer
 */

function getAge(inputString){
  // return the girl's correct age as an integer. Happy coding :)
  return parseInt(inputString[0], 10);
}

console.log(getAge("8 years old"))

module.exports = {getAge}


// https://www.codewars.com/kata/557cd6882bfa3c8a9f0000c1/solutions/javascript
