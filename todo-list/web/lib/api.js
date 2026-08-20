/**
 * Cliente de ../../api. URL fija a propósito (sin `.env`): en local, la api
 * arranca en el puerto 4000 con `node src/main.js` y ya está.
 */
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export async function getTodos() {
  const res = await fetch(`${API_URL}/todos`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`GET /todos failed: ${res.status}`);
  return res.json();
}

export async function createTodo(title) {
  const res = await fetch(`${API_URL}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) throw new Error(`POST /todos failed: ${res.status}`);
  return res.json();
}

export async function completeTodo(id) {
  const res = await fetch(`${API_URL}/todos/${id}/complete`, { method: 'POST' });
  if (!res.ok) throw new Error(`POST /todos/${id}/complete failed: ${res.status}`);
  return res.json();
}

export async function deleteTodo(id) {
  const res = await fetch(`${API_URL}/todos/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(`DELETE /todos/${id} failed: ${res.status}`);
}
