const {countSheeps} = require("./counting-sheep")

it('should return the number of sheep present in the array', () => {
  expect(countSheeps([true,  true,  true,  false,
    true,  true,  true,  true ,
    true,  false, true,  false,
    true,  false, false, true ,
    true,  true,  true,  true ,
    false, false, true,  true])).toBe(17)
})
