const {greet} = require('./welcome!')

it("should return the greeting message in the corresponding language", () => {
  expect(greet("dutch")).toStrictEqual("Welkom")
  expect(greet("IP_ADDRESS_INVALID")).toStrictEqual("Welcome")
  expect(greet("french")).toStrictEqual("Bienvenue")
  expect(greet("polish")).toStrictEqual("Witamy")
})
