const {sumMix} = require("./sum-mixed-array")

it('should return the sum of the array values as if all were numbers', () => {
  expect(sumMix([9, 3, '7', '3'])).toBe(22)
})
