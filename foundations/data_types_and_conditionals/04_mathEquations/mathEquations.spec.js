// Pull the six named values out of mathEquations.js.
const { a, b, c, d, e, f } = require('./mathEquations')

describe('math', () => {
  // a already used test(), so Jest ran this on the starter code.
  test('a is 0', () => {
    expect(a).toEqual(0);
  });

  // Changed test.skip() to test() so Jest checks addition.
  test('b is 9', () => {
    expect(b).toEqual(9);
  });

  // Changed test.skip() to test() so Jest checks multiplication.
  test('c is 66', () => {
    expect(c).toEqual(66);
  });

  // Changed test.skip() to test() so Jest checks the remainder.
  test('d is 1', () => {
    expect(d).toEqual(1);
  });

  // Changed test.skip() to test() so Jest checks the result that uses b.
  test('e is -8', () => {
    expect(e).toEqual(-8);
  });

  // Changed test.skip() to test() so Jest checks the total.
  test('f is 68', () => {
    expect(f).toEqual(68);
  });
});