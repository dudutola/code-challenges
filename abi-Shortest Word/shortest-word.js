// Simple, given a string of words, return the length of the shortest word(s).

// String will never be empty and you do not need to account for different data types.

// assert.strictEqual(findShort("bitcoin take over the world maybe who knows perhaps"), 3);
// assert.strictEqual(findShort("turns out random test cases are easier than writing out basic ones"), 3);
// assert.strictEqual(findShort("Let's travel abroad shall we"), 2);

/**
 * Find the length of the shortest word(s) in a given string
 * @param {string} s a string containing words
 * @returns {number} the length of the shortest word(s)
 */

function findShort(s){
  const words = s.split(' ');

  let shortestWordLength = words[0].length;

  for (let index = 1; index < words.length; index++) {
    if (words[index].length < shortestWordLength) {
      shortestWordLength = words[index].length;
    }
  }

  return shortestWordLength;
}
console.log(findShort("Let's travel abroad shall we"))

module.exports = {findShort};
