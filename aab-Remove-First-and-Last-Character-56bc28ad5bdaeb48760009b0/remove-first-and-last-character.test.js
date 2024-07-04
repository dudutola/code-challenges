const {removeChar} = require("./remove-first-and-last-character");~

it('should return a word without the first and last character', () => {
  expect(removeChar("dulce")).toBe("ulc");
})
