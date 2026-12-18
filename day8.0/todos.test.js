// a fixed date, so the test gives the same result every day
const NOW = new Date("2026-12-16T09:30:00.000Z");
test("addTodo adds a task that is not done", () => {
 assert.deepEqual(addTodo([], "Buy milk", NOW), [
 { id: 1, text: "Buy milk", done: false, createdAt: "2026-12-16T09:30:00.000Z" },
 ]);
});
