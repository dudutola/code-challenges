// Replace With Alphabet Position

// Welcome.

// In this kata you are required to, given a string, replace every letter with its position in the alphabet.

// If anything in the text isn't a letter, ignore it and don't return it.

// "a" = 1, "b" = 2, etc.
// Example

// Input = "The sunset sets at twelve o' clock."
// Output = "20 8 5 19 21 14 19 5 20 19 5 20 19 1 20 20 23 5 12 22 5 15 3 12 15 3 11"


/**
 * Replace each letter with its position in the alphabet
 * @param {string} text the quote to process
 * @returns {string} a string of numbers representing the position in the alphabet
 */

// function alphabetPosition(text) {

//   const alphabet = 'abcdefghijklmnopqrstuvwxyz';

//   return text
//     .toLowerCase()
//     .split('')
//     .filter(letter => alphabet.includes(letter))
//     .map(letter => alphabet.indexOf(letter) + 1)
//     .join(' ')
//   ;
// }

// function alphabetPosition(text) {
//   const alphabet = 'abcdefghijklmnopqrstuvwxyz';

//   const textLowerCase = text.toLowerCase();
//   const textSplited = textLowerCase.split('');
//   const textFiltered = textSplited.filter(letter => {
//     const result = alphabet.includes(letter)
//     return result
//   });
//   const textMapped = textFiltered.map(letter => alphabet.indexOf(letter) + 1)
//   const textJoinned = textMapped.join(' ');
//   return textJoinned;

// }

function alphabetPosition(text) {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';

  text = text.toLowerCase();
  text = text.split('');
  text = text.filter(letter => {
    const result = alphabet.includes(letter)
    return result
  });
  text = text.map(letter => alphabet.indexOf(letter) + 1)
  text = text.join(' ');
  return text;

}

console.log(alphabetPosition('aleLUIa *234'))
// console.log(alphabetPosition("The narwhal bacons at midnight."))

module.exports = {alphabetPosition};


// https://www.codewars.com/kata/546f922b54af40e1e90001da/train/javascript
