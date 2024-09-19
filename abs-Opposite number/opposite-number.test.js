const {opposite} = require('./opposite-number');

it('should return the opposite of given number', () => {
  expect(opposite(0)).toStrictEqual(-0);
  expect(opposite(-4.25)).toStrictEqual(4.25);
  expect(opposite(3.3333333)).toStrictEqual(-3.3333333);
  expect(opposite(-5)).toStrictEqual(5);
  expect(opposite(1)).toStrictEqual(-1);
})
