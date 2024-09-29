// Double Char

// Given a string, you have to return a string in which each character (case-sensitive) is repeated once.
// Examples (Input -> Output):

// * "String"      -> "SSttrriinngg"
// * "Hello World" -> "HHeelllloo  WWoorrlldd"
// * "1234!_ "     -> "11223344!!__  "

/**
 * Repeats each character in the input twice
 * @param {string} str the input where each character will be doubled
 * * @returns {string} a new string with each character repeated twice
 */


function doubleChar(str) {
  // Your code here
  let result = '';

  str.split('').forEach(char => {
    result += char + char;
  })

  return result;
}

console.log(doubleChar("abcd"))

module.exports = {doubleChar};

// https://www.codewars.com/kata/56b1f01c247c01db92000076/train/javascript
