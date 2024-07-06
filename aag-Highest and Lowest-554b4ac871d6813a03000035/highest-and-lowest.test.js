const {highAndLow} = require("./highest-and-lowest")

it('should return the highest and lowest number', () => {
  expect(highAndLow("1 2 3 4 5")).toBe("5 1")
})
