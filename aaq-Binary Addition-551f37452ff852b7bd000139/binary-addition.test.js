const {addBinary} = require('./binary-addition');

it('should return the binary representation of the sum of 1rst and 2nd choice', () => {
  expect(addBinary(1,1)).toBe('10')
  expect(addBinary(5,9)).toBe('1110')
})
