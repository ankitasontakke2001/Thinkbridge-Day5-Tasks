// src/js/functions.js

// Function Declaration
function greet(name) {
  return `Hello, ${name}!`;
}
console.log(greet("Ankita")); // Hello, Ankita!

// Function Expression
const add = function (a, b) {
  return a + b;
};
console.log(add(5, 10)); // 15

// Arrow Function
const multiply = (x, y) => x * y;
console.log(multiply(3, 4)); // 12

// Block Scope with let/const
function scopeExample() {
  if (true) {
    let blockScoped = "I'm inside the block";
    const alsoScoped = "Me too!";
    console.log(blockScoped);
    console.log(alsoScoped);
  }
  // console.log(blockScoped); //  Error: not defined
}
scopeExample();

// Returning values
function square(num) {
  return num * num;
}
console.log(square(6)); // 36
