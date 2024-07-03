const {countBy} = require("./count-by-x")

it('should return multiple of x', () => {
  expect(countBy(1,10)).toStrictEqual([1,2,3,4,5,6,7,8,9,10])
})
