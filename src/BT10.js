function createCounter() {
  let count = 0; // Biến đếm nằm trong phạm vi hàm cha

  return function() {
    count++;      // Mỗi lần gọi, tăng biến count
    return count; // Trả về giá trị hiện tại
  };
}

// Thử gọi:
const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
