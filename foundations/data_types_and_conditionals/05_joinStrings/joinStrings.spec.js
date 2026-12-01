// Load the values exported by joinStrings.js.
const values = require('./joinStrings');

describe('step 2', () => {
  // This test was already enabled in the starter file.
  test('firstName is Carlos', () => {
    expect(values.firstName).toEqual('Carlos');
  });

  // Removed .skip so Jest checks the last name.
  test('lastName is Stevenson', () => {
    expect(values.lastName).toEqual('Stevenson');
  });

  // Removed .skip so Jest checks thisYear as a number.
  test('thisYear is 1965', () => {
    expect(values.thisYear).toEqual(1965);
  });

  // Removed .skip so Jest checks birthYear as a number.
  test('birthYear is 1947', () => {
    expect(values.birthYear).toEqual(1947);
  });

  // Removed .skip so Jest checks the exact greeting, including spaces and punctuation.
  test('greeting is properly output', () => {
    expect(values.greeting).toEqual('Hello! My name is Carlos Stevenson and I am 18 years old.');
  });
});

describe('step 3', () => {
  // Removed .skip so Jest checks that the two names have a space between them.
  test('fullName is Carlos Stevenson', () => {
    expect(values.fullName).toEqual('Carlos Stevenson');
  });

  // Removed .skip so Jest checks that age is the number 18.
  test('age is 18', () => {
    expect(values.age).toEqual(18);
  });
});