const person = { name: "Minh", age: 22 };

for (const key in person) {
  console.log(`${key}: ${person[key]}`);
}
