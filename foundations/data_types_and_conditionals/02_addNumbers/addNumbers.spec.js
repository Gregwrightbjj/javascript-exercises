// Load the addNumbers function from addNumbers.js in this folder.
const addNumbers = require('./addNumbers')

// Group the tests for this function under the name "addNumbers".
describe('addNumbers', () => {
  // Give this individual test a name that Jest shows in the terminal.
  test('adds the numbers together', () => {
    // addNumbers() runs the function and returns a value.
    // Jest checks that the returned value is the number 2.
    expect(addNumbers()).toEqual(2);
  });
});