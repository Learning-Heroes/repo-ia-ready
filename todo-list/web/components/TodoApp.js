'use client';

import { useState } from 'react';
import { createTodo, completeTodo, deleteTodo } from '../lib/api';

/** Presentación + interacción. El fetch inicial vive en app/page.js (server component). */
export function TodoApp({ initialTodos }) {
  const [todos, setTodos] = useState(initialTodos);
  const [title, setTitle] = useState('');

  const pending = todos.filter((todo) => !todo.done).length;

  async function handleAdd(event) {
    event.preventDefault();
    if (!title.trim()) return;
    const todo = await createTodo(title);
    setTodos((current) => [...current, todo]);
    setTitle('');
  }

  async function handleComplete(id) {
    const updated = await completeTodo(id);
    setTodos((current) => current.map((todo) => (todo.id === id ? updated : todo)));
  }

  async function handleDelete(id) {
    await deleteTodo(id);
    setTodos((current) => current.filter((todo) => todo.id !== id));
  }

  return (
    <div className="card">
      <div className="header">
        <h1>Todo list</h1>
        <p className="subtitle">
          {pending === 0 ? 'Todo hecho ✨' : `${pending} pendiente${pending === 1 ? '' : 's'}`}
        </p>
      </div>

      <form className="add-form" onSubmit={handleAdd}>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="¿Qué hay que hacer?"
        />
        <button type="submit">Añadir</button>
      </form>

      {todos.length === 0 ? (
        <p className="empty">No hay tareas. Añade una arriba.</p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className={`todo-item ${todo.done ? 'done' : ''}`}>
              <button
                className="toggle"
                onClick={() => handleComplete(todo.id)}
                disabled={todo.done}
                aria-label={todo.done ? 'Completada' : 'Marcar como completada'}
              >
                {todo.done ? '✓' : ''}
              </button>
              <span className="title">{todo.title}</span>
              <button className="delete" onClick={() => handleDelete(todo.id)} aria-label="Borrar">
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
