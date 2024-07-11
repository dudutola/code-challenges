const {getCount} = require("./disemvowel-trolls")

it('should return the count of vowels in the given string', () => {
  expect(getCount('eneleclud')).toBe(4)
})
