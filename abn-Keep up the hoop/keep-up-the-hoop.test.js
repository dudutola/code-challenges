const {hoopCount} = require('./keep-up-the-hoop');

it('should return a message depending on whether Alex reached 10 hoops or not', () => {
  expect(hoopCount(3)).toBe("Keep at it until you get it")
  expect(hoopCount(11)).toBe("Great, now move on to tricks")
})
