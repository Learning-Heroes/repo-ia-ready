# repo-ia-ready

Material de una sesión formativa sobre cómo estructurar un repo para que un agente
de código lo navegue sin perderse. El único código es el proyecto de referencia
full-stack en `todo-list/` — un backend (`api/`, cero dependencias) y un frontend
(`web/`, Next.js real) que sí requiere `npm install`.

## Índice

| Necesitas | Fichero |
|---|---|
| El checklist entregable | `checklist-repo-ia-ready.md` |
| Recursos para profundizar | `deepening-kit.md` |
| Reglas de agente (BLOCKING), fuente única | [`.agents/guidelines/`](.agents/guidelines/) — `.cursor/rules/*.mdc` son su proyección |
| Backend de referencia | [`todo-list/api/AGENTS.md`](todo-list/api/AGENTS.md) |
| Frontend de referencia (Next.js) | [`todo-list/web/AGENTS.md`](todo-list/web/AGENTS.md) |

`todo-list/api` y `todo-list/web` son dos proyectos
independientes en carpetas hermanas (no un monorepo compartido): cada uno tiene
su propio `AGENTS.md`/`CLAUDE.md`, sin anidar ninguno más dentro de su `src/`.
Ese es exactamente el criterio de [`.agents/guidelines/jit-indexing.md`](.agents/guidelines/jit-indexing.md):
lee el `AGENTS.md` más cercano al fichero que vayas a tocar, no asumas que el de
la raíz tiene el detalle.

## Convenciones al editar este repo

- Todo el contenido en español, tono directo, sin relleno — igual que
  `contexto-persistente/` y `mcp-guia/` en este mismo entorno.
- No inventes cifras ni afirmaciones sobre estándares (AGENTS.md, llms.txt, Agentic
  AI Foundation…) sin poder citarlas — este repo enseña a no inventar contexto,
  así que el propio repo no puede hacerlo.
- No conviertas este `AGENTS.md` en el sitio donde vive todo el detalle: las
  reglas de agente van en `.agents/guidelines/`, las convenciones de cada
  ejemplo en su propio `AGENTS.md`. Este fichero es solo el índice.

## Comandos

```bash
node todo-list/api/src/main.js       # backend, puerto 4000, sin instalar nada
cd todo-list/web && npm install && npm run dev   # frontend, puerto 3000
```

Sin `.env` en ningún lado — ver [`todo-list/web/docs/decisiones.md`](todo-list/web/docs/decisiones.md)
para el por qué. No hay lint/test/build a nivel de este repo — cada proyecto de
`todo-list/` define los suyos si le hacen falta.
