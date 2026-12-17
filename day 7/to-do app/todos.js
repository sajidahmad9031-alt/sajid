export function addTodo(todos, text) {
  const nextId = todos.length === 0
    ? 1
    : Math.max(...todos.map(todo => todo.id)) + 1;

  return [
    ...todos,
    {
      id: nextId,
      text: text,
      done: false
    }
  ];
}

export function formatTodo(todo) {
  return `${todo.done ? "[x]" : "[ ]"} #${todo.id} ${todo.text}`;
}