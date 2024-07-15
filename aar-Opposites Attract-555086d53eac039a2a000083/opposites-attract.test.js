const {lovefunc} = require('./opposites-attract');

it('should return true if they are in love and false if they are not', () => {
  expect(lovefunc(1, 2)).toBe(true)
  expect(lovefunc(5,9)).toBe(false)
})
