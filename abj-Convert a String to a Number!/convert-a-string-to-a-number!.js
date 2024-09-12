// Note: This kata is inspired by Convert a Number to a String!. Try that one too.
// Description

// We need a function that can transform a string into a number. What ways of achieving this do you know?

// Note: Don't worry, all inputs will be strings, and every string is a perfectly valid representation of an integral number.
// Examples

// "1234" --> 1234
// "605"  --> 605
// "1405" --> 1405
// "-7" --> -7

// Test.assertEquals(stringToNumber("1234"),1234)
// Test.assertEquals(stringToNumber("605"), 605)
// Test.assertEquals(stringToNumber("1405"),1405)
// Test.assertEquals(stringToNumber("-7"),  -7)

/**
 * Converts a string to a number
 * @param {string} str the element to be converted into integer
 * @returns {number} the converted number
 */

const stringToNumber = function(str){
  // put your code here
  return parseInt(str);
  // return Number(str);
}


console.log(stringToNumber("1234"));


module.exports = {stringToNumber};
