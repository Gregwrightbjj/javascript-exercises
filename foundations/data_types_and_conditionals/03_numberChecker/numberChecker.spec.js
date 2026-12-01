// Load the numberChecker function from numberChecker.js.
const numberChecker = require('./numberChecker');

describe('numberChecker', () => {
  // This test already used test(), so Jest was already running it.
  test('returns true when number is 1000', () => {
    expect(numberChecker(1000)).toEqual(true);
  });

  // Changed test.skip() to test() so Jest checks the cutoff itself.
  test('returns true when number is 10', () => {
    expect(numberChecker(10)).toEqual(true);
  });

  // Changed test.skip() to test() so Jest checks just below the cutoff.
  test('returns false when number is 9', () => {
    expect(numberChecker(9)).toEqual(false);
  });

  // Changed test.skip() to test() so Jest checks the old special case.
  test('returns false when number is 6', () => {
    expect(numberChecker(6)).toEqual(false);
  });
});