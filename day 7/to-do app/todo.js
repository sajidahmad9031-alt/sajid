
import { loadTodos, saveTodos } from "./store.js";
import { addTodo, formatTodo } from "./todos.js";

const HELP = `Commands:
  node todo.js add "task"
  node todo.js list`;

const [command, ...words] = process.argv.slice(2);

if (command === "add") {
    const text = words.join(" ").trim();

    if (!text) {
        console.error('Please give a task: node todo.js add "Buy milk"');
        process.exitCode = 1;
    } else {
        const todos = addTodo(await loadTodos(), text);
        await saveTodos(todos);
        const todo = todos.at(-1);
        console.log(`Added: #${todo.id} ${todo.text}`);
    }

} else if (command === "list") {
    const todos = await loadTodos();

    if (todos.length === 0) {
        console.log('No tasks yet. Add one: node todo.js add "task"');
    } else {
        todos.forEach((todo) => console.log(formatTodo(todo)));
    }

} else if (command === undefined) {
    console.log(HELP);

} else {
    console.error(`Unknown command: ${command}`);
    console.error(HELP);
    process.exitCode = 1;
}

