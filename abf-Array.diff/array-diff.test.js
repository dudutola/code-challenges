const {arrayDiff} = require('./array-diff');

it('should return a new list with elelments from a excluding those in b', () => {
  expect(arrayDiff([1,2],[1])).toStrictEqual([2])
  expect(arrayDiff([1,2,2], [2])).toStrictEqual([1])
})
