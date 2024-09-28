const {areaOrPerimeter} = require('./area-or-perimeter')

it("should return the area if it's a square and perimeter if it's a retangle", () => {
  expect(areaOrPerimeter(3,  3)).toStrictEqual(9)
  expect(areaOrPerimeter(6, 10)).toStrictEqual(32)
})
