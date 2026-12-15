import test from "node:test";
import assert from "node:assert/strict";
import {
 capitalizeWords, countVowels, isPalindrome,
 uniqueSorted, sumBy, topN,
 groupByLength, invert, pick,
 Stack, safeDivide,
} from "./challenges.js";
const products = [
 { name: "Laptop", price: 52000 },
 { name: "Pen", price: 20 },
 { name: "Phone", price: 18000 },
];
// ---------- strings (Task 3) ----------
test("capitalizeWords: every word starts with a capital", () => {
 assert.equal(capitalizeWords("hello node world"), "Hello Node World");
});
test("capitalizeWords: extra spaces are removed", () => {
 assert.equal(capitalizeWords(" asha PATEL "), "Asha Patel");
});
test("countVowels counts a, e, i, o, u", () => {
 assert.equal(countVowels("JavaScript"), 3);
 assert.equal(countVowels("rhythm"), 0);
});
test("isPalindrome ignores upper and lower case", () => {
 assert.equal(isPalindrome("Madam"), true);
 assert.equal(isPalindrome("node"), false);
});
// ---------- arrays (Task 4) ----------
test("uniqueSorted removes duplicates and sorts numbers", () => {
 assert.deepEqual(uniqueSorted([10, 3, 10, 2, 3]), [2, 3, 10]);
});
test("sumBy adds up one key", () => {
 assert.equal(sumBy(products, "price"), 70020);
});
test("topN gives the names of the top n", () => {
 assert.deepEqual(topN(products, "price", 2), ["Laptop", "Phone"]);
});
test("topN does not change the original list", () => {
 topN(products, "price", 2);
 assert.equal(products[1].name, "Pen");
});
// ---------- objects (Task 5) ----------
test("groupByLength groups words by length", () => {
 const groups = groupByLength(["a", "to", "is", "node"]);
 assert.deepEqual({ ...groups }, { 1: ["a"], 2: ["to", "is"], 4: ["node"] });
});
test("invert swaps keys and values", () => {
 assert.deepEqual(invert({ a: "x", b: "y" }), { x: "a", y: "b" });
});
test("pick keeps only the keys you ask for", () => {
 assert.deepEqual(pick({ a: 1, b: 2, c: 3 }, ["a", "c"]), { a: 1, c: 3 });
});
// ---------- classes and errors (Task 6) ----------
test("Stack: push, peek and size", () => {
 const s = new Stack();
 s.push(1);
 s.push(2);
 assert.equal(s.peek(), 2);
 assert.equal(s.size(), 2);
});
test("Stack: pop gives the last item first", () => {
 const s = new Stack();
 s.push("a");
 s.push("b");
 assert.equal(s.pop(), "b");
 assert.equal(s.pop(), "a");
 assert.equal(s.isEmpty(), true);
});
test("Stack: pop on an empty stack throws", () => {
 assert.throws(() => new Stack().pop(), /Stack is empty/);
});
test("safeDivide divides", () => {
 assert.equal(safeDivide(10, 4), 2.5);
});
test("safeDivide throws when dividing by zero", () => {
 assert.throws(() => safeDivide(1, 0), /Cannot divide by zero/);
});