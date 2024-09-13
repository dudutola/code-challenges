const {findEvenIndex} = require('./equal-sides-of-an-array');

it('should return the index where the sums are equal, and -1 no index', () => {
  expect(findEvenIndex([20,10,-80,10,10,15,35])).toBe(0);
  expect(findEvenIndex([1,100,50,-51,1,1])).toBe(1)
  expect(findEvenIndex([1,2,3,4,5,6])).toBe(-1)
  expect(findEvenIndex([20,10,30,10,10,15,35])).toBe(3)
})
