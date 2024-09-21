const {getAge} = require('./parse-nice-int-from-char-problem');

it('should return the age of the little girl as an integer', () => {
  expect(getAge("4 years old")).toStrictEqual(4);
  expect(getAge("9 years old")).toStrictEqual(9);
  expect(getAge("1 year old")).toStrictEqual(1);
})
