const http = require('node:http');
const todos = require('./todos/todos.service');

function sendJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(payload);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

/** Routes requests to todos.service.js — no business logic lives here. */
async function handleRequest(req, res) {
  const { pathname } = new URL(req.url, 'http://localhost');

  if (req.method === 'OPTIONS') return sendJson(res, 204, null);

  try {
    if (req.method === 'GET' && pathname === '/todos') {
      return sendJson(res, 200, todos.listTodos());
    }

    if (req.method === 'POST' && pathname === '/todos') {
      const body = await readJsonBody(req);
      return sendJson(res, 201, todos.createTodo(body.title));
    }

    const completeMatch = pathname.match(/^\/todos\/(\d+)\/complete$/);
    if (req.method === 'POST' && completeMatch) {
      return sendJson(res, 200, todos.completeTodo(Number(completeMatch[1])));
    }

    const todoMatch = pathname.match(/^\/todos\/(\d+)$/);
    if (req.method === 'DELETE' && todoMatch) {
      todos.deleteTodo(Number(todoMatch[1]));
      return sendJson(res, 204, null);
    }

    return sendJson(res, 404, { error: 'not found' });
  } catch (err) {
    return sendJson(res, 400, { error: err.message });
  }
}

function createServer() {
  return http.createServer(handleRequest);
}

module.exports = { createServer };
