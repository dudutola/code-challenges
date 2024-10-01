// Sum of odd numbers

// Given the triangle of consecutive odd numbers:

//              1
//           3     5
//        7     9    11
//    13    15    17    19
// 21    23    25    27    29
// ...

// Calculate the sum of the numbers in the nth row of this triangle (starting at index 1) e.g.: (Input --> Output)

// 1 -->  1
// 2 --> 3 + 5 = 8

/**
 * Calculate the sum in the nth row of the triangle of consecutive odd numbers
 * @param {number} n the row number of the triangle
 * @returns {number} the sum of the odd numbers in the nth row
 */
function rowSumOddNumbers(n) {
	// TODO
  let sum = 0;

  const oddNumber = n * n - (n - 1);

  for (let index = 0; index < n; index++) {
    const currentOddNumber = oddNumber + (2 * index);
    sum += currentOddNumber;
  }

  return sum;
}

console.log(rowSumOddNumbers(2))

module.exports = {rowSumOddNumbers};

// https://www.codewars.com/kata/55fd2d567d94ac3bc9000064/train/javascript
