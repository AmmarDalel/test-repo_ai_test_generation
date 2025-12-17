/**
 * Adds two numbers
 */
function add(a, b) {
  return a + b;
}

/**
 * Subtracts b from a
 */
function subtract(a, b) {
  return a - b;
}

/**
 * Divides two numbers
 * Throws error if division by zero
 */
function divide(a, b) {
  if (b === 0) {
    throw new Error("Division by zero");
  }
  return a / b;
}

/**
 * Returns true if number is even
 */
function isEven(n) {
  return n % 2 === 0;
}

module.exports = {
  add,
  subtract,
  divide,
  isEven,
};
