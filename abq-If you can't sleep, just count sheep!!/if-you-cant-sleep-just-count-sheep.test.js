const {countSheep} = require('./if-you-cant-sleep-just-count-sheep');

it('should return the murmur "1 sheep...2 sheep...3 sheep..."', () => {
  expect(countSheep(0)).toStrictEqual("");
  expect(countSheep(1)).toStrictEqual("1 sheep...");
  expect(countSheep(2)).toStrictEqual("1 sheep...2 sheep...");
  expect(countSheep(3)).toStrictEqual("1 sheep...2 sheep...3 sheep...");
})
