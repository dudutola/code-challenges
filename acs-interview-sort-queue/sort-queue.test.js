const {printOrderOfDocuments} = require("./sort-queue");


// test('print order of documents', () => {
//   expect(printOrderOfDocuments([[1, 3, 5], [2, 4, 2], [3, 3, 7], [4, 5, 1]])).toStrictEqual([4, 2, 1, 3]));
//   expect(printOrderOfDocuments([[1, 1, 3], [2, 1, 4], [3, 1, 5]])).toStrictEqual([1, 2, 3])
// })
test('print order of documents', () => {
  expect(printOrderOfDocuments([[1, 3, 5], [2, 4, 2], [3, 3, 7], [4, 5, 1]])).toStrictEqual([4, 2, 1, 3]);
  expect(printOrderOfDocuments([[1, 1, 3], [2, 1, 4], [3, 1, 5]])).toStrictEqual([1, 2, 3])
});
