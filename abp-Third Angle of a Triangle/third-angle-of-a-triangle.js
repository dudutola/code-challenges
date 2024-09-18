// You are given two interior angles (in degrees) of a triangle.

// Write a function to return the 3rd.

// Note: only positive integers will be tested.


/**
 * Calculate the third angle of a triangle
 * @param {number} a the first angle in degrees
 * @param {number} b the second angle in degrees
 * @returns {number} return the third angle in degrees
 */

function otherAngle(a, b) {
  return 180 - (a + b);
}

console.log(otherAngle(10, 10))


module.exports = {otherAngle};


// https://www.codewars.com/kata/5a023c426975981341000014/solutions/javascript
