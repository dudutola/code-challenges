const {longest} = require('./two-to-one')

it('should return a sorted list with distinct letters from both s1 and s2', () => {
  expect(longest("aretheyhere", "yestheyarehere")).toStrictEqual("aehrsty");
})
