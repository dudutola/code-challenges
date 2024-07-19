// A pangram is a sentence that contains every single letter of the alphabet at least once. For example, the sentence "The quick brown fox jumps over the lazy dog" is a pangram, because it uses the letters A-Z at least once (case is irrelevant).

// Given a string, detect whether or not it is a pangram. Return True if it is, False if not. Ignore numbers and punctuation.

// it("test1", () => {
//   var string = "The quick brown fox jumps over the lazy dog."
//   assert.strictEqual(isPangram(string), true)
// })
// it("test2", () => {
//   var string = "This is not a pangram."
//   assert.strictEqual(isPangram(string), false)

/**
 * Verify if the given quote is a pangram
 * @param {string} string the given quote
 * @returns {boolean} return true if the quote is a panram, false otherwise
 */
function isPangram(string){
  //...
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';

  const stringLowerCase = string.toLowerCase();

  for (let char of alphabet) {
    if (!stringLowerCase.includes(char)) {
      return false;
    };
  }
  return true;
}

console.log(isPangram('The quick brown fox jumps over the lazy dog.'))
console.log(isPangram('This is not a pangram.'))

module.exports = {isPangram};
