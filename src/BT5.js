const n = 5; // Tính tổng từ 1 đến 5

//for lặp với chỉ số i từ 1 đến n.
let sum1 = 0;
for (let i = 1; i <= n; i++) {
  sum1 += i;
}
console.log("for:", sum1);

//while chạy khi điều kiện còn đúng.
let sum2 = 0;
let i = 1;
while (i <= n) {
  sum2 += i;
  i++;
}
console.log("while:", sum2);

// do...while luôn chạy ít nhất 1 lần, rồi mới kiểm tra điều kiện
let sum3 = 0;
let j = 1;
do {
  sum3 += j;
  j++;
} while (j <= n);
console.log("do...while:", sum3);

// for...of lặp qua từng phần tử của mảng (dễ đọc hơn).
let sum4 = 0;
const arr = Array.from({ length: n }, (_, index) => index + 1); 
// Tạo mảng [1, 2, 3, 4, 5]
for (const num of arr) {
  sum4 += num;
}
console.log("for...of:", sum4);
