function add(a, b) {
 return a + b;
}
// 2. Arrow function (short form, used everywhere in modern code)
const multiply = (a, b) => a * b;
// 3. Default parameter (like def greet(name="friend"))
function greet(name = "friend") {
 return `Hello, ${name}!`;
}
console.log(add(2, 3)); // 5
console.log(multiply(4, 5)); // 20
console.log(greet()); // Hello, friend!
console.log(greet("Asha")); // Hello, Asha!
