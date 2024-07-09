// Complete the function that accepts a string parameter, and reverses each word in the string. All spaces in the string should be retained.
// Examples

// "This is an example!" ==> "sihT si na !elpmaxe"
// "double  spaces"      ==> "elbuod  secaps"

/**
 *
 * @param {string} str the given quote or word
 * @returns {string} reverses each word in the string, all spaces in the string should be retained
 */

function reverseWords(str) {
  // Go for it
  return str
    .split(' ')
    .map(word => word.split('').reverse().join(''))
    .join(' ')
}

console.log(reverseWords("This is an example!"))

module.exports = {reverseWords};
