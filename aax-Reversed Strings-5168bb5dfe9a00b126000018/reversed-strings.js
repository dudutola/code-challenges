// Complete the solution so that it reverses the string passed into it.

// 'world'  =>  'dlrow'
// 'word'   =>  'drow'

/**
 * reverses the string
 * @param {string} str the given word
 * @returns {string} returns the reversed word
 */

function solution(str){
  return str.split('').reverse().join('');
}

console.log(solution('word'))

module.exports = {solution};
