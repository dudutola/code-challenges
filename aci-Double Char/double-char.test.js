const {doubleChar} = require('./double-char')

it("should return a new string with each character repeated twice", () => {
  expect(doubleChar("Adidas")).toStrictEqual("AAddiiddaass")
  expect(doubleChar("1337")).toStrictEqual("11333377")
  expect(doubleChar("illuminati")).toStrictEqual("iilllluummiinnaattii")
  expect(doubleChar("123456")).toStrictEqual("112233445566")
  expect(doubleChar("%^&*(")).toStrictEqual("%%^^&&**((")
})
