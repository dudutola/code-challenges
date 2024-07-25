// You might know some pretty large perfect squares. But what about the NEXT one?

// Complete the findNextSquare method that finds the next integral perfect square after the one passed as a parameter. Recall that an integral perfect square is an integer n such that sqrt(n) is also an integer.

// If the argument is itself not a perfect square then return either -1 or an empty value like None or null, depending on your language. You may assume the argument is non-negative.

// Examples:(Input --> Output)

// 121 --> 144
// 625 --> 676
// 114 --> -1 since 114 is not a perfect square

// Test.assertEquals(findNextSquare(121), 144, "Wrong output for 121");
// Test.assertEquals(findNextSquare(625), 676, "Wrong output for 625");
// Test.assertEquals(findNextSquare(319225), 320356, "Wrong output for 319225");
// Test.assertEquals(findNextSquare(15241383936), 15241630849, "Wrong output for 15241383936");

/**
 * Find the next perfect square after the one passed as a parameter
 * @param {number} sq the input number which should be a perfect square
 * @returns {number} returns the next integral perfect square if the inputt is a perfect square, otherwise -1
 */

function findNextSquare(sq) {
  // Return the next square if sq is a perfect square, -1 otherwise
  const squareRoot = Math.sqrt(sq);

  if (Number.isInteger(squareRoot)) {
    const nextSquareRoot = squareRoot + 1;
    return nextSquareRoot * nextSquareRoot;
  }

  return -1;

  // function calcHypotenuse(a, b) {
  //   return Math.sqrt(a * a + b * b);
  // }
}

console.log(findNextSquare(625))
console.log(findNextSquare(121))

module.exports = {findNextSquare};
