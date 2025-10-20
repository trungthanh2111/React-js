function isFalsy(value) {
  return !value;
}

console.log(isFalsy(0));       // true
console.log(isFalsy(""));      // true
console.log(isFalsy(null));    // true
console.log(isFalsy(undefined)); // true
console.log(isFalsy(NaN));     // true
console.log(isFalsy(false));   // true
console.log(isFalsy("Hello")); // false

