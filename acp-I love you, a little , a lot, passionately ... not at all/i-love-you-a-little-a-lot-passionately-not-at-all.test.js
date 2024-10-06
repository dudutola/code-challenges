const {howMuchILoveYou} = require('./i-love-you-a-little-a-lot-passionately-not-at-all')

it("should return the phrase corresponding to the last petal", () => {
  expect(howMuchILoveYou(3)).toStrictEqual("a lot")
  expect(howMuchILoveYou(6)).toStrictEqual("not at all")
})
