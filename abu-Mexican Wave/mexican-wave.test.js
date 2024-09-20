const {wave} = require('./mexican-wave');

it('should return the Mexican Wave in an array', () => {
  expect(wave("codewars")).toStrictEqual(["Codewars", "cOdewars", "coDewars", "codEwars", "codeWars", "codewArs", "codewaRs", "codewarS"]);
  expect(wave("")).toStrictEqual([]);
  expect(wave("two words")).toStrictEqual(["Two words", "tWo words", "twO words", "two Words", "two wOrds", "two woRds", "two worDs", "two wordS"]);
})
