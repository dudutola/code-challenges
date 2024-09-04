const {findShort} = require('./shortest-word');

it('should return the length of the shortest word(s)', () => {
  expect(findShort("bitcoin take over the world maybe who knows perhaps")).toBe(3)
  expect(findShort("Let's travel abroad shall we")).toBe(2)
})
