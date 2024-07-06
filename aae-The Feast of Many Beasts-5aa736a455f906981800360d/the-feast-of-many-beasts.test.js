const {feast} = require("./the-feast-of-many-beasts")

it('should return true or false to indicate whether the beast is allowed to bring the dish to the feast', () => {
  expect(feast("galinha dourada", "goiaba")).toBe(true)
  expect(feast("great blue heron", "garlic naane")).toBe(false)
  expect(feast("cao", "caldeio")).toBe(true)
})

// expect(functionName(param).toBe(expectedValue))
// expect().toBe()

// fetch().then
// ""
// ()
// {}
// []
// do
// end
// <a></a>
