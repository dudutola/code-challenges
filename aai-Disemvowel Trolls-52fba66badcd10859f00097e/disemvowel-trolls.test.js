const {disemvowel} = require("./disemvowel-trolls")

it('should return a new string with all vowels removed', () => {
  expect(disemvowel('This website is for losers LOL!" would become')).toBe('Ths wbst s fr lsrs LL!" wld bcm')
})
