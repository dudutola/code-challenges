const {solution} = require('./reversed-strings');

it('should return the reversed word', () => {
  expect(solution('dulcelene')).toBe('eneleclud')
  expect(solution('hello')).toBe('olleh')
})
