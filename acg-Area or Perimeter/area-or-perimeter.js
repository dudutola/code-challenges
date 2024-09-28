// Area or Perimeter

// You are given the length and width of a 4-sided polygon. The polygon can either be a rectangle or a square.
// If it is a square, return its area. If it is a rectangle, return its perimeter.

// Example(Input1, Input2 --> Output):

// 6, 10 --> 32
// 3, 3 --> 9

// Note: for the purposes of this kata you will assume that it is a square if its length and width are equal, otherwise it is a rectangle.

/**
 * Calculate either the area of a uqre or the perimeter
 * @param {number} l the length of the polygon
 * @param {number} w the width of the polygon
 * @returns {number} the area if it's a square and perimeter if it's a retangle
 */

const areaOrPerimeter = function(l , w) {
  // Return your answer
  if (l === w) {
    return l * w;
  } else {
    return 2 * (l + w);
  }

  // one line
  // return l == w ? l*w : 2*(l + w)
};


console.log(areaOrPerimeter(3,  3))

module.exports = {areaOrPerimeter};

// https://www.codewars.com/kata/5ab6538b379d20ad880000ab/train/javascript
