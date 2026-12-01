// Create a function named helloWorld. Its code runs when you call helloWorld().
const helloWorld = function () {
  // return hands a value back to whoever called the function.
  // Two quotes with nothing between them mean an empty piece of text.
  return 'Hello, World!';
};

// Make the function available to the test file.
module.exports = helloWorld;