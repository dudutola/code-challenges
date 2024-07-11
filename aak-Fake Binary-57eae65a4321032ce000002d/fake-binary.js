// Given a string of digits, you should replace any digit below 5 with '0' and any digit 5 and above with '1'. Return the resulting string.

// Note: input will never be an empty string

/**
 *
 * @param {string} x the input string digits
 * @returns {string} return the resulting string
 */

// assert.strictEqual(fakeBin('45385593107843568'), '01011110001100111');

// ON doit recuperer string pourquoi faire parseInt dans digit

function fakeBin(x){
  return x
    .split('')
    .map(digit => parseInt(digit) < 5 ? 0 : 1)
    .join('');
}

console.log(fakeBin('45385593107843568'))

module.exports = {fakeBin};
