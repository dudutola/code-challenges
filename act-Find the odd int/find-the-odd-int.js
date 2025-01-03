// Given an array of integers, find the one that appears an odd number of times.

// There will always be only one integer that appears an odd number of times.
// Examples

// [7] should return 7, because it occurs 1 time (which is odd).
// [0] should return 0, because it occurs 1 time (which is odd).
// [1,1,2] should return 2, because it occurs 1 time (which is odd).
// [0,1,0,1,0] should return 0, because it occurs 3 times (which is odd).
// [1,2,2,3,3,3,4,3,3,3,2,2,1] should return 4, because it appears 1 time (which is odd).

/**
 *
 * @param {number[]} A array of integers
 * @returns {number} one integer that appears an odd number of times
 */

function findOdd(A) {
  //happy coding!
  const numberOfTimes = [];

  A.forEach(number => {
    numberOfTimes[number] = (numberOfTimes[number] || 0) + 1;
  });

  for (const number in numberOfTimes) {
    if (numberOfTimes[number] % 2 !== 0) {
      return parseInt(number);
    }
  }
  return null;

}

// another way
// function findOdd(arr) {
//   return arr.find((item, index) => arr.filter(el => el == item).length % 2)
// }

findOdd([1,1,2])
findOdd([7])

module.exports = {findOdd};


// https://www.codewars.com/kata/54da5a58ea159efa38000836/solutions/javascript
