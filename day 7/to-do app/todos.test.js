import test from "node:test";
import assert from "node:assert/strict";
import { nextId, addTodo, formatTodo } from "./todos.js";
test("nextId is 1 for an empty list", () => {
 assert.equal(nextId([]), 1);
});
test("nextId is the highest id + 1", () => {
 assert.equal(nextId([{ id: 1 }, { id: 5 }, { id: 3 }]), 6);
});
test("addTodo adds a task that is not done", () => {
 assert.deepEqual(addTodo([], "Buy milk"), [{ id: 1, text: "Buy milk", done: false }]);
});
test("addTodo does not change the original list", () => {
 const original = [];
 addTodo(original, "Buy milk");
 assert.equal(original.length, 0);
});
test("formatTodo shows [ ] or [x]", () => {
 assert.equal(formatTodo({ id: 1, text: "Buy milk", done: false }), "#1 [ ] Buy milk");
 assert.equal(formatTodo({ id: 2, text: "Learn Git", done: true }), "#2 [x] Learn Git");
});
