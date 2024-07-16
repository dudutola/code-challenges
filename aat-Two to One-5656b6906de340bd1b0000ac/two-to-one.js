// Take 2 strings s1 and s2 including only letters from a to z. Return a new sorted string, the longest possible, containing distinct letters - each taken only once - coming from s1 or s2.
// Examples:

// a = "xyaabbbccccdefww"
// b = "xxxxyyyyabklmopq"
// longest(a, b) -> "abcdefklmopqwxy"

// a = "abcdefghijklmnopqrstuvwxyz"
// longest(a, a) -> "abcdefghijklmnopqrstuvwxyz"

/**
 * A new sorted string, the longest possible, containing distinct letters
 * @param {string} s1 the first list of words
 * @param {string} s2 the second list of words
 * @returns {string} return a sorted list with distinct letters from both s1 and s2
 */

function longest(s1, s2) {
  // your code
  const stringCombination = s1 + s2;

  const uniqueCharacters = new Set(stringCombination);

  const sortedCharactersArray = [...uniqueCharacters];

  sortedCharactersArray.sort();

  return sortedCharactersArray.join('');


  // one line
  // const longest = (s1, s2) => [...new Set(s1+s2)].sort().join('')

  //   const strings = new Set(['x', 'z', 'y']);const sortedStringsArray = [...strings].sort();const sortedStringsSet = new Set(sortedStringsArray);
  // console.log(sortedStringsSet); // {'x', 'y', 'z'}
}

console.log(longest("xyaabbbccccdefww", "xxxxyyyyabklmopq"))

module.exports = {longest};

// function longest(s1, s2) {
//   let output = [];
//   let combi = s1.concat(s2);
//   let array = combi.split('').sort();

//   for (let i = 0; i <= array.length; i++) {
//       console.log(array[i]);//test
//       if (!output.includes(array[i]) ) {
//             output.push(array[i]);
//       }
//   }
//   return output.join('');
// }
