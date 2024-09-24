const {findAverage} = require('./calculate-average');

it('should return the average number', () => {
  expect(findAverage([1,1,1])).toStrictEqual(1);
  expect(findAverage([1,2,3,4])).toStrictEqual(2.5);
})
