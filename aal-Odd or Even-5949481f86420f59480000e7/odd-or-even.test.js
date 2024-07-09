const {oddOrEven} = require("./odd-or-even")

it('should return whether the sum of its elements is odd or even', () => {
  expect(oddOrEven([0, -1, -5])).toBe("even")
  expect(oddOrEven([0, 1, 4])).toBe("odd")
  expect(oddOrEven([0])).toBe("even")
})
