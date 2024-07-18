// A hero is on his way to the castle to complete his mission. However, he's been told that the castle is surrounded with a couple of powerful dragons! each dragon takes 2 bullets to be defeated, our hero has no idea how many bullets he should carry.. Assuming he's gonna grab a specific given number of bullets and move forward to fight another specific given number of dragons, will he survive?

// Return true if yes, false otherwise :)

// assert.strictEqual(hero(10, 5), true);
// assert.strictEqual(hero(7, 4), false);
// assert.strictEqual(hero(4, 5), false);
// assert.strictEqual(hero(100, 40), true);
// assert.strictEqual(hero(1500, 751), false);
// assert.strictEqual(hero(0, 1), false);
/**
 * Determines if the hero will survive based on the number of dragons and bullets
 * @param {number} bullets the bullets the hero has
 * @param {number} dragons the dragons the hero must defeat
 * @returns {boolean} returns true if the hero can defeat all dragons, otherwise false
 */

function hero(bullets, dragons){
  //Get Coding!
  // const bulletsToKill = dragons * 2;

  // if (bullets >= bulletsToKill) {
  //   return true;
  // } else {
  //   return false
  // }

  return bullets >= dragons * 2;
}

console.log(hero(10, 5))
console.log(hero(4, 5))

module.exports = {hero};
