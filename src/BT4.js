function isArrayOrObject(value) {
  if (Array.isArray(value)) {
    return "Array"; // Kiểm tra có phải biến  hay hay không
  } else if (typeof value === "object" && value !== null) {
    return "Object"; // Nếu là object (nhưng không phải null) ->(kiểm tra biến object )
  } 
}

console.log(isArrayOrObject([1, 2, 3]));
console.log(isArrayOrObject({ name: "Thành" }));

