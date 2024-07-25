// ATM machines allow 4 or 6 digit PIN codes and PIN codes cannot contain anything but exactly 4 digits or exactly 6 digits.

// If the function is passed a valid PIN string, return true, else return false.
// Examples (Input --> Output)

// "1234"   -->  true
// "12345"  -->  false
// "a234"   -->  false

/**
 * Accepts a PIN code with 4 or 6 digits long and contain only numbers
 * @param {string} pin the given quote
 * @returns {boolean} returns true if the PIN is valid, false otherwhise
 */

function validatePIN (pin) {
  //return true or false
  const validateRegex = /^(\d{4}|\d{6})$/;
  return validateRegex.test(pin);

  // one line
  // return /^(\d{4}|\d{6})$/.test(pin)
}

console.log(validatePIN("12345"))

module.exports = {validatePIN};
