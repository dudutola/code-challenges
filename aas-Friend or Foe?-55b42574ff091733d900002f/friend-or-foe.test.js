const {friend} = require('./friend-or-foe')

it('should return a list containing only the name with 4 letters', () => {
  expect(friend(["Ryan", "Kieran", "Jason", "Yous"])).toStrictEqual(["Ryan", "Yous"]);
})
