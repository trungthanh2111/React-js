// Với var:
console.log(a); // undefined (được hoisting)
var a = 10;

// Với let:
try {
  console.log(b); // Lỗi ReferenceError
  let b = 20;
} catch (error) {
  console.log(error.message); // "Cannot access 'b' before initialization"
}
