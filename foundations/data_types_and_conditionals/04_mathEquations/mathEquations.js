// Odin already wrote this one. JavaScript calculates 0.
const a = 1 - 1;

// Replace the text "one plus eight" with a calculation.
const b = 1 + 8;

// JavaScript uses * for multiplication.
const c = 22 * 3;

// % gives the remainder. Four fits into five once, with one left over.
const d = 5 % 4;

// Use the value already stored in b, then subtract 17.
const e = b - 17;

// Add the five values above. JavaScript calculates 68.
const f = a + b + c + d + e;

// Give the spec file access to all six values.
module.exports = { a, b, c, d, e, f }