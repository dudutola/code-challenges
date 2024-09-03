// Enough is enough!

// Alice and Bob were on a holiday. Both of them took many pictures of the places they've been, and now they want to show Charlie their entire collection. However, Charlie doesn't like these sessions, since the motif usually repeats. He isn't fond of seeing the Eiffel tower 40 times.
// He tells them that he will only sit for the session if they show the same motif at most N times. Luckily, Alice and Bob are able to encode the motif as a number. Can you help them to remove numbers such that their list contains each number only up to N times, without changing the order?
// Task

// Given a list and a number, create a new list that contains each number of list at most N times, without reordering.
// For example if the input number is 2, and the input list is [1,2,3,1,2,1,2,3], you take [1,2,3,1,2], drop the next [1,2] since this would lead to 1 and 2 being in the result 3 times, and then take 3, which leads to [1,2,3,1,2,3].
// With list [20,37,20,21] and number 1, the result would be [20,37,21].

// assert.sameOrderedMembers(deleteNth([20,37,20,21], 1), [20,37,21])
// assert.sameOrderedMembers(deleteNth([1,1,3,3,7,2,2,2,2], 3), [1, 1, 3, 3, 7, 2, 2, 2])
// assert.sameOrderedMembers(deleteNth([12,39,19,39,39,19,12], 1), [12, 39, 19])

/**
 * Returns a new list icntainig each number o the orinal list at n times
 * @param {number[]} arr the original list
 * @param {number} n the maximum number of times each number appears in the new list
 * @returns {number[]} returns a new list with each number that appears at n times
 */

function deleteNth(arr,n){
  // ...
  const result = [];
  const countingAppears = [];

  for (const number of arr) {
    countingAppears[number] = (countingAppears[number] || 0) + 1;

    if (countingAppears[number] <= n) {
      result.push(number)
    }
  }

  return result;
}

console.log(deleteNth([20,37,20,21],1))


module.exports = {deleteNth};
