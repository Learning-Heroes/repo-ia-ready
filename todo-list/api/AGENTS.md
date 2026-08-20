# todo-list api

Backend real de un todo list: un único módulo (`todos`), servidor HTTP con
`node:http` (sin Express ni ninguna otra dependencia — cero `npm install`).
`../web` (carpeta hermana) es su consumidor — juntos forman el ejemplo full-stack
de esta sesión, pero cada uno es un proyecto independiente, no un monorepo.

## Stack

- Node.js, módulo `node:http` de la librería estándar. Sin dependencias externas,
  sin `.env` — el puerto es `process.env.PORT || 4000`, así que arranca sin
  configurar nada.
- Persistencia en memoria (array) — ver [`docs/decisiones.md`](docs/decisiones.md)
  para el por qué.

## Layout

```text
src/
├── todos/
│   ├── todos.store.js     # Array en memoria + CRUD primitivo
│   ├── todos.service.js   # Reglas de negocio (crear, completar, borrar)
│   └── todos.types.js     # Typedef JSDoc de `Todo`
├── server.js             # Enrutado HTTP → todos.service.js. Sin lógica de negocio aquí.
└── main.js               # Bootstrap: crea el servidor y escucha en PORT
```

## Comandos

```bash
node src/main.js
# escucha en http://localhost:4000
```

## API

| Método | Ruta | Body | Respuesta |
|---|---|---|---|
| GET | `/todos` | — | `200` array de `Todo` |
| POST | `/todos` | `{ "title": string }` | `201` `Todo` |
| POST | `/todos/:id/complete` | — | `200` `Todo` |
| DELETE | `/todos/:id` | — | `204` |

## Convenciones

- Todo el acceso a datos pasa por `todos.service.js` — `server.js` solo enruta y
  serializa, nunca decide reglas de negocio.
- `findTodoOrThrow` es la única forma sancionada de buscar un todo desde otro
  fichero: lanza en vez de devolver `undefined`, así quien lo llama no puede
  "olvidarse" de comprobar el resultado.
- Identificadores en inglés en el código; el resto del repo está en español (ver
  convención general en [`../../AGENTS.md`](../../AGENTS.md)).

## DO NOT

- DO NOT importar `todos.store` desde fuera de `todos/` — pasa siempre por
  `todos.service.js`.
- DO NOT añadir Express, Fastify o cualquier framework HTTP — el objetivo es que
  este ejemplo corra con `node src/main.js` y cero dependencias.
- DO NOT asumir persistencia entre reinicios — es un array en memoria, se vacía
  al reiniciar el proceso (ver [`docs/decisiones.md`](docs/decisiones.md)).
- DO NOT convertir esto en un monorepo con `../web` — son dos proyectos
  independientes en carpetas hermanas bajo `todo-list/`.
