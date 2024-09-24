const {twiceAsOld} = require('./twice-as-old');

it('should return the number of years the father was twice as old as his son (or in how many years he will be twice as old)', () => {
  expect(twiceAsOld(36,7)).toStrictEqual(22);
  expect(twiceAsOld(55,30)).toStrictEqual(5);
  expect(twiceAsOld(22, 1)).toStrictEqual(20);
  expect(twiceAsOld(29, 0)).toStrictEqual(29);
})
