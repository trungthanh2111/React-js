
function add(a, b) {
  return a + b;
}


const addExpression = function(a, b) {
  return a + b;
};

const addArrow = (a, b) => a + b;

console.log(add(2, 3));          // 5
console.log(addExpression(2, 3)); // 5
console.log(addArrow(2, 3));      // 5
