const { booksInStok } = require("./exercise");

// check data.json for book inventory
it("should return the books in stock", () => {
  let bookData = require("./data.json").data;
  expect(booksInStok(bookData)).toStrictEqual([
    {
      title: "Harry Potter and the Philosopher's Stone",
      bookId: "123456",
      amount: 100,
    },
    {
      title: "A Song of Ice and Fire - A Game of Thrones",
      bookId: "123458",
      amount: 150,
    },
    {
      title: "A Song of Ice and Fire - A Clash of Kings",
      bookId: "123459",
      amount: 100,
    },
    {
      title: "A Song of Ice and Fire - A Storm of Swords",
      bookId: "123460",
      amount: 1,
    },
    {
      title: "A Song of Ice and Fire - A Feast for Crows",
      bookId: "123461",
      amount: 10,
    },
    { title: "A Silent Voice", bookId: "123461", amount: 180 },
  ]);
});
