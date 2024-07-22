const {validatePIN} = require('./regex-validate-pin-code');

it('should return true if the PIN is valid, false otherwise', () => {
  expect(validatePIN('123456')).toBe(true)
  expect(validatePIN('1edr')).toBe(false)
})
