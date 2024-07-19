const {isPangram} = require('./detect-pangram');

it('should return true if the quote is a panram, false otherwise', () => {
  expect(isPangram('The quick brown fox jumps over the lazy dog.')).toBe(true)
  expect(isPangram('This is not a pangram.')).toBe(false)
})
