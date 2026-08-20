# JIT indexing en este repo (BLOCKING)

Un agente no carga el repo entero: busca, lee parcialmente lo que la búsqueda
señala, y escribe con lo que cupo en su ventana de contexto. Esta regla existe para
que gaste esa ventana en el `AGENTS.md` correcto, no en adivinar.

## DO NOT asumir que el `AGENTS.md` raíz tiene el detalle

La raíz (`AGENTS.md`) es un índice corto. El detalle de cada proyecto de ejemplo
vive en su propio `AGENTS.md`:

- [`../../todo-list/api/AGENTS.md`](../../todo-list/api/AGENTS.md)
- [`../../todo-list/web/AGENTS.md`](../../todo-list/web/AGENTS.md)

## Required workflow

1. Antes de tocar código de un ejemplo, lee el `AGENTS.md` de esa carpeta —
   no el de la raíz, no el de la carpeta hermana.
2. Antes de citar una convención o un fichero, confírmalo con `Read`/`Glob`
   sobre el repo — no lo inventes a partir del nombre que "suena lógico".
3. Si vas a explicar una decisión de diseño (por qué no hay bloqueo de
   concurrencia, por qué un dato es mock), cita el `docs/decisiones.md` del
   proyecto en vez de inventar una justificación.

## DO NOT anidar un `AGENTS.md` por cada carpeta interna de un mismo proyecto

`todo-list/api/src/todos/` no tiene su propio `AGENTS.md` — sus convenciones
están en el `AGENTS.md` de `todo-list/api`, que es un único proyecto. Un
`AGENTS.md` por submódulo interno es ruido, no índice.
