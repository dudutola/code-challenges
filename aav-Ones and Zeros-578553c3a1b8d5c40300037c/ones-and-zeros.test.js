const {binaryArrayToNumber} = require('./ones-and-zeros');

it('should return the integer representation of the binary number', () => {
  expect(binaryArrayToNumber([0, 1, 1, 0])).toBe(6)
  expect(binaryArrayToNumber([1, 0, 0, 1])).toBe(9)
})
