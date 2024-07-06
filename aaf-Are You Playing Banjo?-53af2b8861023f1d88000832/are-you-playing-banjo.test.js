const {areYouPlayingBanjo} = require("./are-you-playing-banjo")

it('should return a string answering the question, the user plays or doesnt play, only if the name starts with an r or R', () => {
  expect(areYouPlayingBanjo('dulce')).toBe('dulce does not play banjo')
  expect(areYouPlayingBanjo('rui')).toBe('rui plays banjo')
  expect(areYouPlayingBanjo('Dulce')).toBe('Dulce does not play banjo')
  expect(areYouPlayingBanjo('Rita')).toBe('Rita plays banjo')
})
