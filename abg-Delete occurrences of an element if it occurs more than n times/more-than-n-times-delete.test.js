const {deleteNth} = require('./more-than-n-times-delete');

it('should return a new list with elelments from a excluding those in b', () => {
  expect(deleteNth([1,1,3,3,7,2,2,2,2], 3)).toStrictEqual([1, 1, 3, 3, 7, 2, 2, 2])
  expect(deleteNth([12,39,19,39,39,19,12], 1)).toStrictEqual([12, 39, 19])
})
