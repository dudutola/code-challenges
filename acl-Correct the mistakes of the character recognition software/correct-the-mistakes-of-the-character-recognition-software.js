// Correct the mistakes of the character recognition software

// Character recognition software is widely used to digitise printed texts. Thus the texts can be edited, searched and stored on a computer.

// When documents (especially pretty old ones written with a typewriter), are digitised character recognition softwares often make mistakes.

// Your task is correct the errors in the digitised text. You only have to handle the following mistakes:

//     S is misinterpreted as 5
//     O is misinterpreted as 0
//     I is misinterpreted as 1

// The test cases contain numbers only by mistake.

/**
 * Corrects character recognition mistakes in the digitised text
 * @param {string} string the digitised text containing misatakes
 * @returns {string} corrected text with corrected characters
 *
 */


function correct(string)
{
	// your code here
  return string
    .split('5').join('S')
    .split('0').join('O')
    .split('1').join('I')
  ;
}

// function correct(s){
// 	s = s.split('');
//   for (var i = 0; i < s.length; i++) {
//     if (s[i] === '5') s[i] = 'S';
//     else if (s[i] === '0') s[i] = 'O';
//     else if (s[i] === '1') s[i] = 'I';
//     }
//   return s.join('');
// }

console.log(correct("L0ND0N"))

module.exports = {correct};

// https://www.codewars.com/kata/577bd026df78c19bca0002c0/train/javascript
