# Repo IA-ready

> Material de la sesión **Repo IA-ready: audita y reestructura tu repo para que la
> IA lo navegue sin perderse**. Puente desde M1.04 (`contexto-persistente/`) y M1.05
> (`mcp-guia/`), y hacia M1.08.

**Objetivo:** que el alumno audite y reestructure su repo para que un agente de
código lo navegue sin perderse — sin necesariamente cambiar qué hace el código, solo
cómo está organizado.

## Estructura

```
repo-ia-ready/
├── README.md                          # esto
├── AGENTS.md                          # índice corto — este mismo repo aplica lo que enseña
├── CLAUDE.md                          # @AGENTS.md
├── .agents/guidelines/                # reglas de agente (SSOT): principios.md, jit-indexing.md
├── .cursor/rules/                     # proyección de .agents/guidelines/ para Cursor
├── checklist-repo-ia-ready.md         # 🧾 entregable: checklist + las tres preguntas de validación
├── deepening-kit.md                   # 📚 entregable: para ir más allá
└── todo-list/                         # 🐙 entregable: proyecto de referencia full-stack
    ├── api/                              # backend Node (node:http), cero dependencias
    └── web/                              # frontend Next.js real, npm install && npm run dev
```

`todo-list/api` y `todo-list/web` son dos proyectos
independientes en carpetas hermanas, no un monorepo: cada uno tiene su propio
`AGENTS.md`/`CLAUDE.md` (sin `README.md` — ver por qué en
[`.agents/guidelines/principios.md`](.agents/guidelines/principios.md)), y ninguno
anida otro `AGENTS.md` dentro de su código.

## Cómo usar este repo

1. `todo-list/api` es un backend de todo list mínimo, sin dependencias. Arranca en
   una terminal:
   ```bash
   node todo-list/api/src/main.js
   ```
   y en otra, instala y arranca el frontend:
   ```bash
   cd todo-list/web && npm install && npm run dev
   ```
   `http://localhost:3000` lista los todos, deja añadir uno, completarlo y
   borrarlo — de verdad, sin `.env` ni mocks (ver `todo-list/web/docs/decisiones.md`).
2. Lee [`.agents/guidelines/principios.md`](.agents/guidelines/principios.md) y
   [`jit-indexing.md`](.agents/guidelines/jit-indexing.md) para el detalle
   regla-por-regla; los `AGENTS.md` de cada ejemplo son la aplicación concreta.
3. Usa `checklist-repo-ia-ready.md` sobre un repo real (propio o legacy) — incluye
   las tres preguntas de validación al final.
4. `deepening-kit.md` tiene las fuentes, el caso de producción real
   (`herolabs-backend/.agents/`, `herolabs-frontend/`) y las sesiones previas de las
   que depende esta.

## Los cuatro principios, en una frase cada uno

| Principio | En una frase |
|---|---|
| Naming descriptivo | El nombre debe responder "qué hace" sin abrir el fichero |
| Módulos pequeños | Un fichero, una responsabilidad — para poder leerlo parcialmente con provecho |
| Docs junto al código | La documentación que no está a un `cd` de distancia se desincroniza |
| Convenciones explícitas | Lo que no está escrito, el agente lo infiere del primer ejemplo que encuentre — y puede que sea la excepción |

Detalle regla-por-regla: [`.agents/guidelines/principios.md`](.agents/guidelines/principios.md).

## Fuentes

- [agents.md](https://agents.md) · especificación de `AGENTS.md` (Agentic AI Foundation, Linux Foundation)
- [Claude Code · Memory](https://docs.claude.com) · `CLAUDE.md` y `@imports`
- Ver [`deepening-kit.md`](deepening-kit.md) para el resto, incluida la investigación empírica citada en `.agents/guidelines/principios.md`.
