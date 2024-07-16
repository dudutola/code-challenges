// Can you find the needle in the haystack?

// Write a function findNeedle() that takes an array full of junk but containing one "needle"

// After your function finds the needle it should return a message (as a string) that says:

// "found the needle at position " plus the index it found the needle, so:

// Example(Input --> Output)

// ["hay", "junk", "hay", "hay", "moreJunk", "needle", "randomJunk"] --> "found the needle at position 5"

// Note: In COBOL, it should return "found the needle at position 6"

/**
 * Function that finds the needle and return a message with its position
 * @param {Array} haystack a list containing various elements
 * @returns {string} returns a message indicating the needle position
 */

function findNeedle(haystack) {
  // your code here
  const index = haystack.findIndex((element) => element === "needle");

  // const array1 = [5, 12, 8, 130, 44];
  // const isLargeNumber = (element) => element > 13;
  // // Expected output: 3

  return `found the needle at position ${index}`;

  // one line
  // return "found the needle at position " + haystack.indexOf("needle");
}

console.log(findNeedle(["hay", "junk", "hay", "hay", "moreJunk", "needle", "randomJunk"]))

console.log(findNeedle(['3', '123124234', undefined, 'needle', 'world', 'hay', 2, '3', true, false]))

module.exports = {findNeedle};
