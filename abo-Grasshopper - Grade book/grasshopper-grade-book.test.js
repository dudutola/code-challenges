const {getGrade} = require('./grasshopper-grade-book');

it('should return the letter value associated with that grade', () => {
  expect(getGrade(95,90,93)).toBe("A")

  expect(getGrade(70,70,100)).toBe("B")

  expect(getGrade(70,70,70)).toBe("C")

  expect(getGrade(65,70,59)).toBe("D")

  expect(getGrade(44,55,52)).toBe("F")
})
