const {paperwork} = require('./beginner-series-1-school-paperwork');

it('should return the total number of pages required, or 0 if n and m is less than 0', () => {
  expect(paperwork(5, 5)).toBe(25);
  expect(paperwork(-5, 5)).toBe(0);
  expect(paperwork(-5, -5)).toBe(0);
})
