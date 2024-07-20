const {number} = require('./number-of-people-in-the-bus')

it('should return the number of people remaining on the bus', () => {
  expect(number([[3,0],[9,1],[4,10],[12,2],[6,1],[7,10]])).toStrictEqual(17);
})
