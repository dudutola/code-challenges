// Duplicate Encoder

// The goal of this exercise is to convert a string to a new string where each character in the new string is "(" if that character appears only once in the original string, or ")" if that character appears more than once in the original string. Ignore capitalization when determining if a character is a duplicate.
// Examples

// "din"      =>  "((("
// "recede"   =>  "()()()"
// "Success"  =>  ")())())"
// "(( @"     =>  "))(("

// Notes

// Assertion messages may be unclear about what they display in some languages. If you read "...It Should encode XXX", the "XXX" is the expected result, not the input!

/**
 * Convert a string to a new string where each character in the new string is "(" if unique or ")" if duplicate
 * @param {string} word the input to encode
 * @returns {string} the encoded sting with "(" for unique character or ")" for duplicates
 */

function duplicateEncode(word){
  // ...
  const lowerCasedWord = word.toLowerCase();

  const countWords = {};

  for (let character of lowerCasedWord) {
    countWords[character] = (countWords[character] || 0) + 1;
  }

  return lowerCasedWord
    .split('')
    .map(character => (countWords[character] > 1 ? ')' : '('))
    .join('')
  ;
}

console.log(duplicateEncode("din"))

module.exports = {duplicateEncode};


// https://www.codewars.com/kata/54b42f9314d9229fd6000d9c/train/javascript
