const {findNb} = require('./build-a-pile-of-cubes');

it('should return the number of cubes needed, or -1 if no such number exists.', () => {
  expect(findNb(1071225)).toStrictEqual(45)
  expect(findNb(91716553919377)).toStrictEqual(-1)
})
