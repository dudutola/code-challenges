// Bob needs a fast way to calculate the volume of a cuboid with three values: the length, width and height of the cuboid. Write a function to help Bob with this calculation.

/**
 * Calculate the volume of a cuboid with three values: the length, width and height
 * @param {number} length the length of cuboid
 * @param {number} width the width of cuboid
 * @param {number} height the height of cuboid
 * @returns {number} the volume of a cuboid
 */
class Kata {
  static getVolumeOfCuboid(length, width, height) {
    // your code here
    return length * width * height
  }
}


console.log(Kata.getVolumeOfCuboid(1,2,2))

module.exports = {Kata}


// https://www.codewars.com/kata/58261acb22be6e2ed800003a/solutions/javascript
