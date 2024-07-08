const {greet} = require("./returning-strings")

it('should  return a greeting with the person name', () => {
  expect(greet('samuel')).toBe("Hello, samuel how are you doing today?")
})
