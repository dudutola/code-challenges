const {min, max} = require('./find-maximum-and-minimum-values-of-a-list');

it('should return the maximun and minimun number in the list', () => {
  expect(min([-52, 56, 30, 29, -54, 0, -110])).toStrictEqual(-110);
  expect(min([42, 54, 65, 87, 0])).toStrictEqual(0);
  expect(max([4,6,2,1,9,63,-134,566])).toStrictEqual(566);
  expect(max([5])).toStrictEqual(5);
})
