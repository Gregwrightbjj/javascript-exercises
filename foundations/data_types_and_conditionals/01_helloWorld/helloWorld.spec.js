// Load the function from helloWorld.js in this same folder.
const helloWorld = require('./helloWorld');

// Group the tests for this exercise under the name "Hello World".
describe('Hello World', function () {
  // Give this specific check a name that Jest can show in its output.
  test('says "Hello, World!"', function () {
    // helloWorld() runs the function. expect() receives what it returns.
    // toEqual() checks that the returned text matches exactly.
    expect(helloWorld()).toEqual('Hello, World!');
  });
});