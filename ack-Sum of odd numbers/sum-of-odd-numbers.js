// Sum of odd numbers

// Given the triangle of consecutive odd numbers:

//              1
//           3      5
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
    // n -> 5
    // index -> 0, 1
    const currentOddNumber = oddNumber + (2 * index);
    // oddNumber -> 21, 21
    // currentOddNumber -> 21 + (2 x 0) = 21, 21 + (2 x 1) = 23,
    sum += currentOddNumber;
    // sum -> 21 + 0(21), 21 + 23(44)
  }

  return sum;
  // return n * n * n
}


// function rowSumOddNumbers(n) {
//   let sum = 0;
//   let currentOddNumber = 1;

//   for (let index = 0; index < n; index++) {
//     let currentLine = index + 1;

//     // console.log({currentLine});

//     // currentLineValues, movies, colors
//     // currentLineValueList, moviesList, colorList
//     let currentLineListValues = [];
//     for (let i = 0; i < currentLine; i++) {
//       currentLineListValues.push(currentOddNumber);
//       currentOddNumber += 2;
//     }

//     sum = currentLineListValues.reduce((acc, currentValue) => acc + currentValue, 0)
//     console.log({sum});
//   }
//   return sum;
// }
console.log(rowSumOddNumbers(24))

module.exports = {rowSumOddNumbers};

// https://www.codewars.com/kata/55fd2d567d94ac3bc9000064/train/javascript


  // // 21    23    25    27    29
  // for (let i = 0; i < currentLine; i++) {
  //   // currentLine -> 5
  //   // i -> 0, 1, 2, 3, 4,
  //   currentLineListValues.push(currentOddNumber);
  //   // currentLineListValues -> [21, 23, 25, 27, 29]
  //   currentOddNumber += 2;
  //   // currentOdNumber -> 23, 25, 27, 29, 31
  // }

  // let currentLine
  // let currentLineListValues
  // let  = 0;

  // 4 - 21    23    25    27    29

  // sum = currentLineListValues // 21 + 23 + 25 + 27 + 29 = 125
