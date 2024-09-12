const {stringToNumber} = require('./convert-a-string-to-a-number!');

it('should return the converted number', () => {
  expect(stringToNumber("605")).toBe(605)
  expect(stringToNumber("1405")).toBe(1405)
})
