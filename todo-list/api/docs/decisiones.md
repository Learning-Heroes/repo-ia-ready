# Decisiones (por qué, no qué)

## Por qué en memoria

Ejemplo didáctico: cero dependencias, se ejecuta con `node src/main.js` sin
instalar nada ni levantar una base de datos. En un repo real esto sería
`todos.store.js` hablando con una base de datos de verdad — en herolabs-backend,
por ejemplo, `@learning-heroes/lh-nest-libs` → `lh-database`. Los datos se
reinician cada vez que el proceso arranca (dos todos de ejemplo, ver
`todos.store.js`).

## Por qué `node:http` y no Express/Fastify

El objetivo del ejemplo es que se pueda leer y arrancar sin `npm install`. Añadir
un framework HTTP habría sido más "realista" en el sentido de "así se hace en
producción", pero habría roto la regla de este repo de cero dependencias en el
backend — y `node:http` ya es suficiente para las cuatro rutas que expone.

## Por qué CORS abierto (`Access-Control-Allow-Origin: *`)

`../web` corre en otro puerto (`next dev`, típicamente 3000) y necesita poder
llamar a esta API desde el navegador. En un backend real esto se restringiría al
origen exacto del frontend — aquí se deja abierto a propósito para que el ejemplo
funcione sin configurar nada.

## Por qué `completeTodo`/`deleteTodo` no son atómicos

Es un único proceso, sin servidor concurrente real detrás (Node procesa cada
request en su event loop, pero no hay transacciones). No hay condición de carrera
práctica con este volumen de tráfico, pero en un backend con una base de datos
real esto necesitaría una transacción. No se implementa aquí a propósito, para no
ensuciar el ejemplo — pero queda escrito, en vez de dejar que cada persona (o
agente) lo asuma a su manera.
