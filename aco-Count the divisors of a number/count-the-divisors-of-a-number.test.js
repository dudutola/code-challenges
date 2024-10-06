const {getDivisorsCnt} = require('./count-the-divisors-of-a-number')

it("should return the count of divisors", () => {
  expect(getDivisorsCnt(1)).toStrictEqual(1)
  expect(getDivisorsCnt(10)).toStrictEqual(4)
  expect(getDivisorsCnt(11)).toStrictEqual(2)
})
