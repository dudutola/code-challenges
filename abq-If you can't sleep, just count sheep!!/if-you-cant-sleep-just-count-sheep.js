// If you can't sleep, just count sheep!!
// Task:

// Given a non-negative integer, 3 for example, return a string with a murmur: "1 sheep...2 sheep...3 sheep...". Input will always be valid, i.e. no negative integers.

/**
 * String that counts sheep to the given number
 * @param {number} num the number of sheep to count
 * @returns {string} the murmur "1 sheep...2 sheep...3 sheep..."
 */

var countSheep = function (num){
  //your code here
  let murmur = '';

  for (let index = 1; index <= num; index++) {
    murmur += `${index} sheep...` ;
  }

  return murmur;
}


console.log(countSheep(0))
console.log(countSheep(3))


module.exports = {countSheep};


// https://www.codewars.com/kata/5b077ebdaf15be5c7f000077/train/javascript
