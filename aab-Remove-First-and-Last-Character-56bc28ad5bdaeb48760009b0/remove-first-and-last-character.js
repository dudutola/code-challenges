// It's pretty straightforward. Your goal is to create a function that removes the first and last characters of a string. You're given one parameter, the original string. You don't have to worry about strings with less than two characters.

/**
 *
 * @param {string} str the word to remove the 1rst and last character
 * @returns {string} returns the word without the 1rst and last
 */

function removeChar(str){
  //You got this!
  return str.slice(1, -1);
};

module.exports = {removeChar};
