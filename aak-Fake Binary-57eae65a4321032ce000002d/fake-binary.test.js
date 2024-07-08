const {fakeBin} = require("./disemvowel-trolls")

it('should the resulting string with 0 and 1', () => {
  expect(fakeBin('45385593107843568')).toBe('01011110001100111')
})
