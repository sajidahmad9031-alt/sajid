console.log("Hello from Node.js!")
console.log("hello i am sajid")
console.log("hello.js.")
console.log("sajid")
console.log("node hello.js ");
console.log("sajid");
for (let n = 1; n <= 10; n++) {
    console.log(n);
}
for (let n = 1; n <= 10; n++) {
    let result = n % 2 === 0 ? "even" : "odd";

    console.log(n + " is " + result);
}

let marks = [78, 92, 65, 88];

// 1. Calculate total
let total = marks.reduce((sum, m) => sum + m, 0);

// 2. Calculate average
let average = total / marks.length;

// 3. Find highest marks
let highest = Math.max(...marks);

// 4. Find lowest marks
let lowest = Math.min(...marks);


const students = [
    { name: "Asha", marks: 82, city: "Pune" },
    { name: "Ravi", marks: 68, city: "Delhi" },
    { name: "Neha", marks: 91, city: "Pune" },
    { name: "Arjun", marks: 74, city: "Mumbai" },
    { name: "Priya", marks: 88, city: "Delhi" }
];

// (a) Students with marks above 75
const above75 = students.filter(student => student.marks > 75);
console.log("Above 75:", above75);

// (b) Only names of those students
const names = above75.map(student => student.name);
console.log("Student names:", names);

// (c) Sort students from highest to lowest
const sortedStudents = [...students].sort((a, b) => b.marks - a.marks);
console.log("Sorted students:", sortedStudents);

// (d) Print as a table
console.table(sortedStudents);

// (e) Find student named Neha
const neha = students.find(student => student.name === "Neha");
console.log("Found student:", neha);

// Bonus: Count students per city
const cityCount = students.reduce((result, student) => {
    result[student.city] = (result[student.city] || 0) + 1;
    return result;
}, {});

console.log("Students per city:", cityCount);
