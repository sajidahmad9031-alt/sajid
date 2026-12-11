class Dog {
 constructor(name) {
 this.name = name;
 }
 bark() {
 return `${this.name} says woof`;
 }
}
const d = new Dog("Tommy");
console.log(d.bark());


