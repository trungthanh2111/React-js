const person = {
  name: "Minh",
  age: 22,
  introduce() {
    // "this" đại diện cho object "person"
    console.log(`Xin chào, tôi là ${this.name}, ${this.age} tuổi.`);
  },
};

person.introduce(); 
// 👉 Kết quả: "Xin chào, tôi là Minh, 22 tuổi."
