const {sumTwoSmallestNumbers} = require('./sum-of-two-lowest-positive-integers');

it('should return the sum of the lowest positive numberse', () => {
  expect(sumTwoSmallestNumbers([3, 87, 45, 12, 7])).toBe(10)
  expect(sumTwoSmallestNumbers([15, 28, 4, 2, 43])).toBe(6)
})
