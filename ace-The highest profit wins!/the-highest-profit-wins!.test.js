const {minMax} = require('./the-highest-profit-wins!')

it('should return the minimum and maximum number of the given list', () => {
  expect(minMax([3, 6, 9])).toStrictEqual([3, 9])
  expect(minMax([2334454, 5])).toStrictEqual([5, 2334454])
  expect(minMax([5])).toStrictEqual([5, 5])
})
