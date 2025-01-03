const {findOdd} = require('./find-the-odd-int')

it("should return the number that appears an odd number of times", () => {
  expect(findOdd([0])).toStrictEqual(0)
  expect(findOdd([0,1,0,1,0])).toStrictEqual(0)
  expect(findOdd([1,2,2,3,3,3,4,3,3,3,2,2,1])).toStrictEqual(4)
})
