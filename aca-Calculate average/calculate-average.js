// Calculate average


// Write a function which calculates the average of the numbers in a given list.

// Note: Empty arrays should return 0.

/**
 * Calculate the average of numbers in a given list
 * @param {number[]} array list of numbers
 * @returns {number} the average number
 */

function findAverage(array) {
  // your code here
  if (array.length === 0) {
    return 0;
  }

  const sumAverage = array.reduce((acc, curr) => acc + curr, 0);

  return sumAverage / array.length;
}

console.log(findAverage([1,2,3]));

module.exports = {findAverage};

// https://www.codewars.com/kata/57a2013acf1fa5bfc4000921/train/javascript
