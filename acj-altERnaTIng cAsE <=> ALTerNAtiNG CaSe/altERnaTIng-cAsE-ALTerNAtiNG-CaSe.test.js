const {toAlternatingCase} = require('./altERnaTIng-cAsE-ALTerNAtiNG-CaSe')

it("should return a new input with alternate case", () => {
  expect(toAlternatingCase("HELLO WORLD")).toStrictEqual("hello world")
  expect(toAlternatingCase("hello WORLD")).toStrictEqual("HELLO world")
  expect(toAlternatingCase("12345")).toStrictEqual("12345")
  expect(toAlternatingCase("String.prototype.toAlternatingCase")).toStrictEqual("sTRING.PROTOTYPE.TOaLTERNATINGcASE")
})
