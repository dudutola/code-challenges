const {longestConsec} = require('./consecutive-strings');

it('should return the longest string formed by k consecutive strings', () => {
  expect(longestConsec(["zone", "abigail", "theta", "form", "libe", "zas"], 2)).toStrictEqual("abigailtheta");
  expect(longestConsec(["ejjjjmmtthh", "zxxuueeg", "aanlljrrrxx", "dqqqaaabbb", "oocccffuucccjjjkkkjyyyeehh"], 1)).toStrictEqual("oocccffuucccjjjkkkjyyyeehh");
  expect(longestConsec(["it","wkppv","ixoyx", "3452", "zzzzzzzzzzzz"], 0)).toStrictEqual("");
  expect(longestConsec(["it","wkppv","ixoyx", "3452", "zzzzzzzzzzzz"], 3)).toStrictEqual("ixoyx3452zzzzzzzzzzzz")
})
