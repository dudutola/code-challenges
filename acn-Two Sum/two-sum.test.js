const {twoSum} = require('./two-sum')

it("should return the indices of 2 numbers in the list that added together gives the target", () => {
  expect(twoSum([1, 2, 3], 4)).toStrictEqual([0, 2])
  expect(twoSum([1234, 5678, 9012], 14690)).toStrictEqual([1, 2])
  expect(twoSum([2, 2, 3], 4)).toStrictEqual([0, 1])
  expect(twoSum([2, 3, 1], 3)).toStrictEqual([0, 2])
})
