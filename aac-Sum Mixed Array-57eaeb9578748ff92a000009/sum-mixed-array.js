// Given an array of integers as strings and numbers, return the sum of the array values as if all were numbers.

// Return your answer as a number.
// assert.strictEqual(sumMix([9, 3, '7', '3']), 22);

/**
 *
 * @param {Array.<number|string>} x it's an array with string or number values
 * @returns {number} return the sum of the array values as if all were numbers
 */

function sumMix(x){
  // return x.reduce((acc, currValue) => acc + Number(currValue), 0)
  return x.reduce((acc, currValue) => acc + parseInt(currValue), 0)
}

console.log(sumMix([9, 3, '7', '3']));

module.exports = {sumMix};

// if () {
//   num * num
//   num ** 2 // num^2
//   2 ** 2 // 2^2
//   2 ** 3 // 2^3
// }
