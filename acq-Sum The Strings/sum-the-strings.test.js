const {sumStr} = require('./sum-the-strings')

it("should return the sum of 2 integers as a string", () => {
  expect(sumStr("4","5")).toStrictEqual("9")
  expect(sumStr("34","5")).toStrictEqual("39")
})
