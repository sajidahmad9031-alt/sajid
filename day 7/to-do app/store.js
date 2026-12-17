import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
const FILE = path.join(import.meta.dirname, "todos.json"); // always next to this file
export async function loadTodos() {
 try {
 const text = await readFile(FILE, "utf8");
 return JSON.parse(text);
 } catch (err) {
 if (err.code === "ENOENT") return []; // first run: no file yet, so no tasks
 throw err; // any other problem: don't hide it
 }
}
export async function saveTodos(todos) {
 await writeFile(FILE, JSON.stringify(todos, null, 2));
}
