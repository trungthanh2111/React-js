const user = {
  name: "Minh",
  regularFunc: function() {
    console.log("regularFunc this.name:", this.name);
  },
  arrowFunc: () => {
    console.log("arrowFunc this.name:", this.name);
  }
};

user.regularFunc(); // regularFunc this.name: Minh
user.arrowFunc();   // arrowFunc this.name: undefined
