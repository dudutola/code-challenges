const {comp} = require('./are-they-the-same')

it('should return true if array2 contains the squared value of array1, otherwise false', () => {
  expect(comp([3, 6, 9])).toStrictEqual([9, 36, 81])
})
