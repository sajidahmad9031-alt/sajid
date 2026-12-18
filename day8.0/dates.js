const now = new Date();
const options = { day: "numeric", month: "short", year: "numeric" };
console.log(now.toISOString()); // how we SAVE a date (in todos.json)
console.log(now.toLocaleDateString("en-IN", options)); // how we SHOW it
const saved = "2026-12-16T09:30:00.000Z";
const back = new Date(saved); // text back to a Date
console.log(back.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }));