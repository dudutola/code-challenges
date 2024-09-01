const {sumArray} = require('./sum-without-highest-and-lowest-number');

it('should return the sum of the highest and lowest element', () => {
  expect(sumArray([ 6, 2, 1, 8, 10 ])).toBe(16)
  expect(sumArray(null)).toBe(0)
})
