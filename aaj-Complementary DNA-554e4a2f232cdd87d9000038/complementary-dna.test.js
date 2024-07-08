const {dnaStrand} = require("./complementary-dna")

it('should return he other complementary side of the dna word', () => {
  expect(dnaStrand('ATTGC')).toBe('TAACG')
})
