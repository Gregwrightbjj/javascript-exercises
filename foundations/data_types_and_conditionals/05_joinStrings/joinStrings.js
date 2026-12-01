/*
 First name: Carlos
 Last name: Stevenson
 This year: 1965
 Birth year: 1947

 The greeting should read: "Hello! My name is Carlos Stevenson and I am 18 years old."
*/

// Add your code right below, good luck!

// Names are text, so they go inside quotes.
const firstName = 'Carlos';
const lastName = 'Stevenson';

// Years are numbers, so JavaScript can subtract them.
const thisYear = 1965;
const birthYear = 1947;

// Join the names with a space so they read as two words.
const fullName = firstName + ' ' + lastName;

// Calculate the age from the two years already stored above.
const age = thisYear - birthYear;

// Use the two smaller results to build the same sentence.
const greeting = 'Hello! My name is ' + fullName
  + ' and I am ' + age + ' years old.';

// Do not change this
module.exports = {
  firstName: typeof firstName === 'undefined' ? undefined : firstName,
  lastName: typeof lastName === 'undefined' ? undefined : lastName,
  thisYear: typeof thisYear === 'undefined' ? undefined : thisYear,
  birthYear: typeof birthYear === 'undefined' ? undefined : birthYear,
  greeting: typeof greeting === 'undefined' ? undefined : greeting,
  fullName: typeof fullName === 'undefined' ? undefined : fullName,
  age: typeof age === 'undefined' ? undefined : age
}
