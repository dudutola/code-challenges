// Your task is to make two functions ( max and min, or maximum and minimum, etc., depending on the language ) that receive a list of integers as input, and return the largest and lowest number in that list, respectively.
// Examples (Input -> Output)

// * [4,6,2,1,9,63,-134,566]         -> max = 566, min = -134
// * [-52, 56, 30, 29, -54, 0, -110] -> min = -110, max = 56
// * [42, 54, 65, 87, 0]             -> min = 0, max = 87
// * [5]                             -> min = 5, max = 5

// Notes

//     You may consider that there will not be any empty arrays/vectors.

/**
 * Finds he maximun and minimun number in the list of numbers
 * @param {number[]} list list of numbers
 * @returns {number} return the maximun and minimun number in the list
 */

var min = function(list){
  let minValue = list[0];
  for (let index = 1; index < list.length; index++) {
    if (list[index] < minValue) {
      minValue = list[index];
    }
  }

  return minValue;
}

var max = function(list){
  let maxValue = list[0];
  for (let index = 1; index < list.length; index++) {
    if (list[index] > maxValue) {
      maxValue = list[index];
    }
  }

  return maxValue;
}

console.log(min([4,6,2,1,9,63,-134,566]) === -134)
console.log(max([4,6,2,1,9,63,-134,566]) === 6)


module.exports = {min, max};
