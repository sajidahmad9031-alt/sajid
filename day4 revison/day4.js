console.log("hello sajid")
console.log("age = 21")
console.log("Hello from Node.js!");
console.log("Node version:", process.version)
console.log("hi")
// for table
const students = [
 { name: "Asha", marks: 82 },
 { name: "Ravi", marks: 68 },
 { name: "Neha", marks: 91 },
];
const toppers = students.filter((s) => s.marks > 75); // df[df["marks"] > 75]
const names = toppers.map((s) => s.name); // [ 'Asha', 'Neha' ]
console.table(students); // like print(df)