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

// let arr = [1,2,3]

// let sum = arr.reduce((acc, cur) => {
//   return acc + cur
// }, 0)

// console.log(invert([1, 2, 3, 4, 5]))
console.log(invert([1, 2, 3, 4, 5]))
// console.log(sum)
module.exports = {invert};

/*
THINGS TO DO WITH WITH LIST
1. Reduce to a single value - use array.reduce()
2. Convert each item to a different value - use array.map() or use forEach(), for loop
3. Filter the list - use array.filter() or for loop
*/
