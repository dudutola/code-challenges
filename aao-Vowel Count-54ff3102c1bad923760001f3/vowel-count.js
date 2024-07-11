// Return the number (count) of vowels in the given string.

// We will consider a, e, i, o, u as vowels for this Kata (but not y).

// The input string will only consist of lower case letters and/or spaces.

/**
 *
 * @param {string} str the given string with vowels
 * @returns {number} return the count of vowels in the given string
 */

function getCount(str) {

  const vowels = ['a', 'e', 'i', 'o', 'u'];

  let countTotal = 0;

  str = str.toLowerCase();

  for (let vowel of str) {
    if (vowels.includes(vowel)) {
      countTotal++;
    }
  }
  return countTotal;
}

console.log(getCount('hambidullilah'))
console.log(getCount('hello'))
console.log(getCount('eneleclud'))

module.exports = {getCount};
