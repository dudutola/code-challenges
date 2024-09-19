const {SeriesSum} = require('./sum-of-the-first-nth-term-of-series');

it('should return the sum of the first n terms of the sequence, rounded to 2 decimal places', () => {
  expect(SeriesSum(2)).toStrictEqual("1.25");
  expect(SeriesSum(3)).toStrictEqual("1.39");
  expect(SeriesSum(4)).toStrictEqual("1.49");
})
