// I love you, a little , a lot, passionately ... not at all

// Who remembers back to their time in the schoolyard, when girls would take a flower and tear its petals, saying each of the following phrases each time a petal was torn:

    // "I love you"
    // "a little"
    // "a lot"
    // "passionately"
    // "madly"
    // "not at all"

// If there are more than 6 petals, you start over with "I love you" for 7 petals, "a little" for 8 petals and so on.

// When the last petal was torn there were cries of excitement, dreams, surging thoughts and emotions.

// Your goal in this kata is to determine which phrase the girls would say at the last petal for a flower of a given number of petals. The number of petals is always greater than 0.


/**
 * Determine which phrase the girls would say at the last petal for a flower of a given number of petals
 * @param {number} nbPetals the number of petals on the flower
 * @returns {number} the phrase corresponding to the last petal
 */

function howMuchILoveYou(nbPetals) {
  // your code
  const petalsPhrases = [
    "I love you",
    "a little",
    "a lot",
    "passionately",
    "madly",
    "not at all"
  ]

  return petalsPhrases[(nbPetals - 1) % 6];
}

console.log(howMuchILoveYou(7))

module.exports = {howMuchILoveYou};

// another solution

// function howMuchILoveYou(nbPetals) {
//   switch ((nbPetals - 1) % 6) {
//       case 1:
//           return "a little";
//       case 2:
//           return "a lot";
//       case 3:
//           return "passionately";
//       case 4:
//           return "madly";
//       case 5:
//           return "not at all";
//       default:
//           return "I love you";
//   }
// }


// https://www.codewars.com/kata/57f24e6a18e9fad8eb000296/train/javascript
