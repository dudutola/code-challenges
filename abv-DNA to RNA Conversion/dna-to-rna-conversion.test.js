const {DNAtoRNA} = require('./dna-to-rna-conversion');

it('should return the converted rna sequence', () => {
  expect(DNAtoRNA("TTTT")).toStrictEqual("UUUU");
  expect(DNAtoRNA("GCAT")).toStrictEqual("GCAU");
  expect(DNAtoRNA("GACCGCCGCC")).toStrictEqual("GACCGCCGCC");
})
