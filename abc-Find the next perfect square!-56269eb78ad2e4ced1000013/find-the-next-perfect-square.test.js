const {findNextSquare} = require('./find-the-next-perfect-square');

it('should return the next integral perfect square if the inputt is a perfect square, otherwise -1', () => {
  expect(findNextSquare(121)).toBe(144);
  expect(findNextSquare(625)).toBe(676);
  expect(findNextSquare(114)).toBe(-1);
})
