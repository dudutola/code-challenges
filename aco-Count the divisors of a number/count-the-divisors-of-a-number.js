// Count the divisors of a number

// Count the number of divisors of a positive integer n.

// Random tests go up to n = 500000, but fixed tests go higher.
// Examples (input --> output)

// 4 --> 3 // we have 3 divisors - 1, 2 and 4
// 5 --> 2 // we have 2 divisors - 1 and 5
// 12 --> 6 // we have 6 divisors - 1, 2, 3, 4, 6 and 12
// 30 --> 8 // we have 8 divisors - 1, 2, 3, 5, 6, 10, 15 and 30

// Note you should only return a number, the count of divisors. The numbers between parentheses are shown only for you to see which numbers are counted in each case.


/**
 * Returns the number of divisors of a positive integer n
 * @param {number} n the positive integer to count divisors
 * @returns {number} the count of divisors
 */


function getDivisorsCnt(n){
  // todo
  let count = 0;

  for (let index = 1; index <= n; index++) {
    if (n % index === 0) {
      count++;
    };
  }

  return count;
}


// function getDivisorsCnt(n){
//   // todo
//   let count = 0;

//   for (let index = 1; index <= n / 2; index++) {
//     if (n % index === 0) {
//       count++;
//     };
//   }

//   return count + 1;
// }


console.log(getDivisorsCnt(54))
console.log(getDivisorsCnt(30))

module.exports = {getDivisorsCnt};

// https://www.codewars.com/kata/542c0f198e077084c0000c2e/train/javascript
