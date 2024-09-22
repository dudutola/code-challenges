// Twice as old

// Your function takes two arguments:

//     current father's age (years)
//     current age of his son (years)

// Сalculate how many years ago the father was twice as old as his son (or in how many years he will be twice as old). The answer is always greater or equal to 0, no matter if it was in the past or it is in the future.

/**
 * Сalculate how many years ago the father was twice as old as his son (or in how many years he will be twice as old)
 * @param {number} dadYearsOld the current age of father in years
 * @param {number} sonYearsOld the current age of son in years
 * @returns {number} the number of years the father was twice as old as his son (or in how many years he will be twice as old)
 */

function twiceAsOld(dadYearsOld, sonYearsOld) {
  // your code here
  let doubleAgeSon = sonYearsOld * 2;

  return dadYearsOld > doubleAgeSon ? dadYearsOld - doubleAgeSon : doubleAgeSon - dadYearsOld;
}

console.log(twiceAsOld(42, 21))

module.exports = {twiceAsOld}


// https://www.codewars.com/kata/5b853229cfde412a470000d0/solutions/javascript
