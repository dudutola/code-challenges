const {findNeedle} = require('./a-needle-in-the-haystack');

it('should return a message indicating the needle position', () => {
  expect(findNeedle(['283497238987234', 'a dog', 'a cat', 'some random junk', 'a piece of hay', 'needle', 'something somebody lost a while ago'])).toBe('found the needle at position 5')
  expect(findNeedle(['3', '123124234', undefined, 'needle', 'world', 'hay', 2, '3', true, false])).toBe('found the needle at position 3')
})
