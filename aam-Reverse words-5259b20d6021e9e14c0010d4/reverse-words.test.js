const {reverseWords} = require("./reverse-words")

it('should return reversed words in the string, all space should be retained', () => {
  expect(reverseWords("This is an example!")).toBe("sihT si na !elpmaxe")
})
