/**
 * In-memory storage for todos. Nothing outside this folder should require this
 * file directly — go through todos.service.js instead (see ../../AGENTS.md).
 */
const todos = [
  { id: 1, title: 'Comprar leche', done: false },
  { id: 2, title: 'Escribir el informe', done: true },
];
let nextId = 3;

function findAll() {
  return todos;
}

function findById(id) {
  return todos.find((todo) => todo.id === id);
}

function insert(todo) {
  todos.push(todo);
  return todo;
}

function remove(id) {
  const index = todos.findIndex((todo) => todo.id === id);
  if (index === -1) return false;
  todos.splice(index, 1);
  return true;
}

function generateId() {
  return nextId++;
}

module.exports = { findAll, findById, insert, remove, generateId };
