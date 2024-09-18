const {otherAngle} = require('./third-angle-of-a-triangle');

it('should return the third angle in degrees', () => {
  expect(otherAngle(30, 60)).toBe(90)
  expect(otherAngle(60, 60)).toBe(60)
  expect(otherAngle(43, 78)).toBe(59)
  expect(otherAngle(10, 20)).toBe(150)
})
