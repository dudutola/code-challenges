// Given a set of numbers, return the additive inverse of each. Each positive becomes negatives, and the negatives become positives.

// [1, 2, 3, 4, 5] --> [-1, -2, -3, -4, -5]
// [1, -2, 3, -4, 5] --> [-1, 2, -3, 4, -5]
// [] --> []

// You can assume that all values are integers. Do not mutate the input array.

/**
 *
 * @param {number[]} array an array of numbers
 * @returns {number[]} returns the same array with the oposto number
 */

function invert(array) {
  return array.reduce((acc, currValue) => {
    acc.push(-currValue);
    return acc;
  }, []);

  // less code
  // return array.map(num => -num);
}

module.exports = {invert};
