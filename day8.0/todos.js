function formatDate(iso) {
 const options = { day: "numeric", month: "short", year: "numeric" };
 return new Date(iso).toLocaleDateString("en-IN", options);
}
export function formatTodo(todo) {
 const box = todo.done ? "x" : " ";
 // tasks from Day 7 have no createdAt: then show nothing
 const added = todo.createdAt ? ` (added ${formatDate(todo.createdAt)})` : "";
 return `#${todo.id} [${box}] ${todo.text}${added}`;
}
