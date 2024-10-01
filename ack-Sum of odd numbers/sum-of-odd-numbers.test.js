const {rowSumOddNumbers} = require('./sum-of-odd-numbers')

it("should return the sum of the odd numbers in the nth row", () => {
  expect(rowSumOddNumbers(1)).toStrictEqual(1)
  expect(rowSumOddNumbers(2)).toStrictEqual(8)
  expect(rowSumOddNumbers(42)).toStrictEqual(74088)
})
