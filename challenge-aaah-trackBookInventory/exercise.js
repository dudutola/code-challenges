/**
 * Challenge: Track Book Inventory
 *
 * Create a function that reads the book inventory data from data.json
 * and populates the datalist in the DOM with available books (amount > 0).
 *
 * Steps:
 * 1. Fetch the data from data.json
 * 2. Filter the books to only include those with amount > 0
 * 3. Insert the available books into the DOM (make use of label, input and datalist tags)
 * If you have time left you can improve functionality:
 * - Add a warning when the client chooses a book that has less than 10 copies in stock ("only 10 copies left")
 * - other stuff
 */

/**
 * Filter books from the inventory that are in stock
 * @param {Array} bookData a list of book objects from the inventory
 * @returns {Array} a list with the available books
 */

function booksInStok(bookData) {
  // select the books in stock

  if (!bookData) {
    fetch('data.json')
    .then(response => response.json())
    .then(dataBooks => {
      const booksInStock = dataBooks.data.filter(book => book.amount > 0);

      //populate DOM
      const sectionElement = document.querySelector('section');

      const labelElement = document.createElement('label');
      labelElement.innerText = 'Select a book:';
      labelElement.htmlFor = 'book';

      const inputElement = document.createElement('input');
      inputElement.list = 'listOfBooks';
      inputElement.id = 'book';
      inputElement.name = 'book';
      inputElement.type = 'text';

      const datalist = document.createElement('datalist');
      datalist.id = 'listOfBooks';

      sectionElement.appendChild(labelElement);
      sectionElement.appendChild(inputElement);
      sectionElement.appendChild(datalist);

      booksInStock.forEach(book => {
        const option = document.createElement('option');
        option.value = book.title;

        datalist.appendChild(option);
      });
    })
    .catch(error => console.error('Error loading inventory:', error));
  } else {
    const booksInStock = bookData.filter(book => book.amount > 0);
    return booksInStock;
  }
}

fetch('data.json')
  .then(response => response.json())
  .then(dataBooks => {
    const sectionElement1 = document.querySelector('section')

    booksInStok(dataBooks.data).forEach(book => {

      const pElement = document.createElement('p')
      pElement.innerText = book.title;

      sectionElement1.appendChild(pElement)
    })
  })

// module.exports = { booksInStok };
