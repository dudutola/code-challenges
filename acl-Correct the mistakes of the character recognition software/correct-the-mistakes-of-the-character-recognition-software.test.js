const {correct} = require('./correct-the-mistakes-of-the-character-recognition-software')

it("should return the corrected text with corrected characters", () => {
  expect(correct("DUBL1N")).toStrictEqual("DUBLIN")
  expect(correct("51NGAP0RE")).toStrictEqual("SINGAPORE")
  expect(correct("BUDAPE5T")).toStrictEqual("BUDAPEST")
  expect(correct("PAR15")).toStrictEqual("PARIS")
})
