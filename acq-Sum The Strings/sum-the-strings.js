// Sum The Strings

// Create a function that takes 2 integers in form of a string as an input, and outputs the sum (also as a string):

// Example: (Input1, Input2 -->Output)

// "4",  "5" --> "9"
// "34", "5" --> "39"
// "", "" --> "0"
// "2", "" --> "2"
// "-5", "3" --> "-2"

// Notes:

//     If either input is an empty string, consider it as zero.

//     Inputs and the expected output will never exceed the signed 32-bit integer limit (2^31 - 1)

/**
 * Sums 2 integers as strings and return the result as a string as well
 * @param {string} a the first integer as a string
 * @param {string} b the second integer as a string
 * @returns {string} the sum of 2 integers as a string
 */


function sumStr(a,b) {
  a = a === '' ? 0 : parseInt(a);
  b = b === '' ? 0 : parseInt(b);

  const sum = a + b;

  return sum.toString();
}

console.log(sumStr("4", "5"))

module.exports = {sumStr};


//     https://www.codewars.com/kata/5966e33c4e686b508700002d/train/javascript
