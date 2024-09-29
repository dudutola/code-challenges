const {duplicateEncode} = require('./duplicate-encoder')

it('should return the encoded sting with "(" for unique character or ")" for duplicates', () => {
  expect(duplicateEncode("recede")).toStrictEqual("()()()")
  expect(duplicateEncode("Success")).toStrictEqual(")())())")
  expect(duplicateEncode("(( @")).toStrictEqual("))((")
})
