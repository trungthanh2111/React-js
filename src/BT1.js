
function testvar() {
    if (true){
        var a = 10;
        let b = 20;
        const c = 3.14;
        console.log("var không có block scope, chỉ có phạm vi trong hàm:" ,a,
            "Không cho khai báo lại trong cùng phạm viCó thể gán lại giá trị:",b,
            "Phù hợp cho giá trị cố định, không thay đổi sau khi gán lần đầu:",c); 
    }
    
}
testvar();