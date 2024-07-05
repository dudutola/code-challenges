const {invert} = require("./invert-values")

it('should return the opposite number, invert negative to additive, and vice versa', () => {
  expect(invert([1, 2, 3, 4, 5])).toStrictEqual([-1, -2, -3, -4, -5])
  expect(invert([1, -2, 3, -4, 5])).toStrictEqual([-1, 2, -3, 4, -5])
})
