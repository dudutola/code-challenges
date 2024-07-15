// Timmy & Sarah think they are in love, but around where they live, they will only know once they pick a flower each. If one of the flowers has an even number of petals and the other has an odd number of petals it means they are in love.

// Write a function that will take the number of petals of each flower and return true if they are in love and false if they aren't.

/**
 *
 * @param {number} flower1 Timmy's flower
 * @param {number} flower2 Sarah's flower
 * @returns {boolean} return true if they are in love and false if they aren't
 */

function lovefunc(flower1, flower2){
  // moment of truth
  if ((flower1 % 2 === 0 && flower2 % 2 !== 0) || (flower1 % 2 !== 0 && flower2 % 2 === 0)) {
    return true
  } else {
    return false
  }

  // in one line
  // return flower1 % 2 !== flower2 % 2;
}

console.log(lovefunc(1, 2))
console.log(lovefunc(2, 2))

module.exports = {lovefunc};
