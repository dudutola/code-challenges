// There was a test in your class and you passed it. Congratulations!

// But you're an ambitious person. You want to know if you're better than the average student in your class.

// You receive an array with your peers' test scores. Now calculate the average and compare your score!

// Return true if you're better, else false!
// Note:

// Your points are not included in the array of your class's points. Do not forget them when calculating the average score!


/**
 * This function will accept a list of my peers' test scores and my own test score
 * and it will return a boolean specifying whether my score is above the average
 *
 * @param {number[]} classPoints My peers test scores
 * @param {number} yourPoints My test score
 * @returns {boolean} Return if my test score is above the average
 */
function betterThanAverage(classPoints, yourPoints) {
  // Your code here
  let sumOfClassPoints = classPoints.reduce((sum, cur) => sum + cur, 0 )
  let average = sumOfClassPoints / classPoints.length // classPoints divided by the number of peers

  return (yourPoints > average) ? true : false
}

console.log(betterThanAverage([1,2,3,5],3))
console.log(betterThanAverage([2, 3], 5));
console.log(betterThanAverage([100, 40, 34, 57, 29, 72, 57, 88], 75));
console.log(betterThanAverage([12, 23, 34, 45, 56, 67, 78, 89, 90], 9));
console.log(betterThanAverage([41, 75, 72, 56, 80, 82, 81, 33], 50));
console.log(betterThanAverage([29, 55, 74, 60, 11, 90, 67, 28], 21));
