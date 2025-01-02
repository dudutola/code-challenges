/*
You are developing a system to manage a printer's document queue. The printer processes documents based on priority (1 to 5, where 5 is highest) and arrival time. Documents with higher priority should be printed first. If priorities are equal, documents should be printed in the order they arrive (FIFO). Each document has an ID, piority , and content length.
Write a function that takes an array of documents and returns the sequence of document IDs in the order they should be printed.

EXAMPLE 1

Input: [[1, 3, 5], [2, 4, 2], [3, 3, 7], [4, 5, 1]]

Output: [4, 2, 1, 3]

Explanation: Document 4 prints first (priority 5), followed by 2 (priority 4), then 1 and 3 (both priority 3, maintain arrival order).

EXAMPLE 2

Input: [[1, 1, 3], [2, 1, 4], [3, 1, 5]]

Output: [1, 2, 3]

Explanation: All documents have same priortity (1), so they maintain their original order

REQUIREMENTS

1. Function should accept an array of documents where each document is represented as [id, priority, length]
2. Priority range from 1 (lowest) to 5 (highest)
3. Documents with same priority should maintain their original order (FIFO)
4. Return an array of document IDs in the order they should be printed
5. Input array will have at least 1 document and maximum 100 documents
6. Document IDs are unique positive integers
*/

// each array has arrays inside, the second number index 1 = priority, based on that we get the output


/**
 * Array of document's attributes (id, priority, contentLength)
 * @typedef {number[]} documentA
 * [1,3,4]
 */

/**
 * @typedef {Array.<[id: number, priority: number, length: number]>} documentB array of document's attributes
 */


/**
 *
 * @param {Array.<[documentB]>} documentsQueue array of documents
 * @returns {number[]} the documend IDs in the order they should be printed
 */

function printOrderOfDocuments(documentsQueue) {
  let newBox = [];
  for (let j = 0; j < documentsQueue.length; j++) {
      if (newBox.length === 0) {
        newBox.push(documentsQueue[j]);
      } else {
        for (let i = 0; i < newBox.length; i++) {
          let currentQueueDocPriority = documentsQueue[j][1];
          let currentQueueDocId = documentsQueue[j];
          let currentNewBoxDocPriority = newBox[i][1];
          if (currentQueueDocPriority > currentNewBoxDocPriority) {
            newBox.splice(i, 0, currentQueueDocId);
            break;
          } else {
            newBox.push(currentQueueDocId);
            break;
          }
        }
      }
      // documentsQueue.shift()


  }

  return newBox.map(doc => doc[0]);
}



console.log(printOrderOfDocuments([[1, 3, 5], [2, 4, 2], [3, 3, 7], [4, 5, 1]]))
// console.log(printOrderOfDocuments([[1, 1, 3], [2, 1, 4], [3, 1, 5]]))

module.exports = {printOrderOfDocuments};
;
