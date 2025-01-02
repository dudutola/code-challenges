const { findCellCoordinates } = require("./find-cell-coordinates");

let arrayOfNumbers = [
  [1,2,3,4],
  [5,6,7,8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
]


it('returns the rowIndex and the columnIndex of the number given', () => {
  expect(findCellCoordinates(arrayOfNumbers, 9)).toStrictEqual([2,0]);
  expect(findCellCoordinates(arrayOfNumbers, 11)).toStrictEqual([2, 2]);
});


// 1. given puzzleCells and a numberN return [rowIndex, columnIndex]
