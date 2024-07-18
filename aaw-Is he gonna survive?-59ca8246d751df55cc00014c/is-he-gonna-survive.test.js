const {hero} = require('./is-he-gonna-survive');

it('should return true if the hero can defeat all dragons, otherwise false', () => {
  expect(hero(20, 10)).toBe(true)
  expect(hero(2, 3)).toBe(false)
})
