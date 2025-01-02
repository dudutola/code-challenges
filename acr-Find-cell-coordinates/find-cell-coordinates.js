
// write description like codewars
// use jsdoc

let arrayOfRows = [
  [1,2,3,4],
  [5,6,7,8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
]

/** @typedef */
/**
 * Array of values in a row
 * @typedef {number[]} rowValues
 * [1,2,3,4]
 */

/**
 * Return an array with 2 elements: rowIndex and columnIndex
 * @param {rowValues[]} arrayOfRows a given list with arrays inside
 * @param {number} targetNumber the number to find in arrayOfRows
 * @returns {number[]} the rowIndex and the columnIndex of the number given
 */

function findCellCoordinates(arrayOfRows, targetNumber) {
  for (let rowIndex = 0; rowIndex < arrayOfRows.length; rowIndex++) {
    const rowElement = arrayOfRows[rowIndex];
    const columnIndex = rowElement.indexOf(targetNumber);
    const targetNumberFound = columnIndex !== -1;

    if (targetNumberFound) {
      return [rowIndex, columnIndex]
    }
  }
}

console.log(findCellCoordinates(arrayOfRows, 11))
console.log(findCellCoordinates(arrayOfRows, 2))
console.log(findCellCoordinates(arrayOfRows, 16))
console.log(findCellCoordinates(arrayOfRows, 5))

/** @type {string[]}} */
let colors;


module.exports = {findCellCoordinates};

/*
1. use debugger to see the value of the variables in the code
2. indicate the value type in the variable name:
  let buttonElemen
  t = document.getElementById('button');
3. use jsdoc to define the type of the variable:

*/

// /** @type {HTMLElement} */
// let cellElement = document.querySelector('td')

// /** @type {HTMLElement} */
// let rowElementt = document.querySelector('tr');

// /** @type {[HTMLElement]} */
// let rowElementList = document.querySelectorAll('tr');

// /** @type {HTMLElement} */
// let arrayOfRowss = [
//   [1,2,3,4],
//   [5,6,7,8],
//   [9, 10, 11, 12],
//   [13, 14, 15, 16],
// ]

// /** @type {HTMLElement} */
// const rowElement = arrayOfRows[rowIndex];

// /** @type {HTMLElement} */
// const columnIndex = rowElement.indexOf(targetNumber);
