// Your order, please

// Your task is to sort a given string. Each word in the string will contain a single number. This number is the position the word should have in the result.

// Note: Numbers can be from 1 to 9. So 1 will be the first word (not 0).

// If the input string is empty, return an empty string. The words in the input String will only contain valid consecutive numbers.
// Examples

// "is2 Thi1s T4est 3a"  -->  "Thi1s is2 3a T4est"
// "4of Fo1r pe6ople g3ood th5e the2"  -->  "Fo1r the2 g3ood 4of th5e pe6ople"
// ""  -->  ""

/**
 * Sorts words in a string with numbers and words
 * @param {string} words the input string containing words and numbers
 * @returns {string} the sorted words as a single string
 */


function order(words){
  // ...
  let result = [];
  let wordsSplited = words.split(' ');

  wordsSplited.forEach(word => {
    let parsedCharPosition;

    for (let index = 0; index < word.length; index++) {
      let character = word[index];

      if (character >= '0' && character <= '9') {
        parsedCharPosition = parseInt(character);
      }
    }
    result[parsedCharPosition - 1] = word;
  })

  return result.join(' ');
}

console.log(order('is2 Thi1s T4est 3a'))

module.exports = {order};

// https://www.codewars.com/kata/55c45be3b2079eccff00010f/train/javascript
