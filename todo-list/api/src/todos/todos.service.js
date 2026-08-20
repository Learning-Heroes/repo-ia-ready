const store = require('./todos.store');

function listTodos() {
  return store.findAll();
}

/** Creates a todo. Throws if `title` is empty — never trust the caller validated it. */
function createTodo(title) {
  const trimmed = String(title || '').trim();
  if (!trimmed) throw new Error('title is required');
  const todo = { id: store.generateId(), title: trimmed, done: false };
  return store.insert(todo);
}

/** The only sanctioned way to look up a todo elsewhere in the app: throws instead of returning undefined. */
function findTodoOrThrow(id) {
  const todo = store.findById(id);
  if (!todo) throw new Error(`Todo ${id} not found`);
  return todo;
}

function completeTodo(id) {
  const todo = findTodoOrThrow(id);
  todo.done = true;
  return todo;
}

function deleteTodo(id) {
  findTodoOrThrow(id);
  store.remove(id);
}

module.exports = { listTodos, createTodo, findTodoOrThrow, completeTodo, deleteTodo };
