# Deepening Kit · Repo IA-ready

Para quien quiera ir más allá de la sesión. Agrupado por tipo, no por orden de
importancia.

## Estándares

- **[agents.md](https://agents.md)** — la especificación de `AGENTS.md`. Publicada
  por OpenAI en agosto de 2025, donada en diciembre de 2025 a la **Agentic AI
  Foundation** (Linux Foundation), junto con MCP (Anthropic) y goose (Block). Léelo
  para ver los campos que sí y los que no son parte del estándar — este repo sigue
  la convención, no la reinventa.
- **[Claude Code · Memory](https://docs.claude.com)** — cómo Claude Code resuelve
  `CLAUDE.md`, los `@imports`, y por qué (a diferencia de Codex, Cursor, etc.) no lee
  `AGENTS.md` por sí solo. Ya se cubrió en la sesión M1.04 (`contexto-persistente/`
  en este mismo entorno) — este repo asume ese contexto y no lo repite.
- **[llms.txt](https://llmstxt.org)** — estándar hermano, pero para que un LLM
  entienda un sitio de documentación en tiempo de inferencia, no un repositorio de
  código. Útil para no confundir los dos problemas.

## Lectura

- **Packmind — [Context engineering for large codebases](https://packmind.com/context-engineering-ai-coding/context-engineering-large-codebases/)**
  — el marco QUÉ / CÓMO / POR QUÉ / BUCLES DE VALIDACIÓN detrás de
  [`.agents/guidelines/principios.md`](../.agents/guidelines/principios.md), con más
  detalle y con anti-patrones (instrucciones vagas, documentación obsoleta,
  sobrecarga de contexto).
- **Agentailor — [Top AI agent standards to know in 2026](https://blog.agentailor.com/posts/top-ai-agent-standards-2026)**
  — panorama de qué estándares además de `AGENTS.md`/MCP están en juego ahora mismo.

## Investigación

- **["Agent READMEs: An Empirical Study of Context Files for Agentic Coding"](https://arxiv.org/abs/2511.12884)**
  — estudio empírico sobre qué contienen estos ficheros en la práctica, y qué los
  hace efectivos: separación clara de secciones, ejemplos concretos frente a
  descripciones abstractas, información desactualizada como principal causa de que
  dejen de funcionar.

## Casos reales (en este entorno)

- **`.agents/` de este mismo repo** — versión en miniatura del patrón SSOT +
  proyecciones: dos ficheros en `.agents/guidelines/` y sus proyecciones en
  `.cursor/rules/*.mdc`. Sin `SYNC.md` ni CI — a esa escala no hace falta, pero el
  patrón es el mismo que en el caso real de abajo.
- **`herolabs-backend/.agents/`** — el mismo patrón llevado a un monorepo de
  producción real: `.agents/guidelines/` como fuente de verdad única, `.claude/` y
  `.cursor/` como proyecciones de solo lectura que apuntan ahí, un contrato de
  sincronización explícito (`SYNC.md`) y un script (`agents-check.mjs`) que lo
  verifica en CI.
- **`herolabs-frontend/`** — el mismo patrón (`.agents/`, `AGENTS.md` por app) en un
  monorepo de frontend real (Nuxt/Vue, no Next.js — `todo-list/web`
  usa Next.js solo porque es el framework más reconocible para una demo corta, no
  porque sea el stack real de Hero Labs).
- **`herolabs-backend/.agents/guidelines/graphify.md`** — un paso más allá del JIT
  indexing manual: grafos de conocimiento generados y con alcance por servicio, para
  cuando un índice en Markdown ya no basta. No es necesario para un repo pequeño —
  mencionado aquí para saber que existe cuando el repo crezca lo suficiente.
- **`contexto-persistente/`** — la sesión anterior (M1.04) sobre `AGENTS.md` /
  `.cursor/rules/` / `CLAUDE.md` como contexto persistente. Este repo asume ese
  contenido; si algo de `.agents/guidelines/` no termina de encajar, empieza por
  ahí.
- **`mcp-guia/`** — la sesión de MCP (M1.05). Distinto problema (qué herramientas
  externas puede llamar el agente) pero mismo criterio de fondo: lo que no aporta
  información que el repo no tenga ya es ruido, tanto en un `.mcp.json` como en un
  `AGENTS.md`.

## Para seguir practicando

- Corre las tres preguntas de la sección "Validación" de
  [`checklist-repo-ia-ready.md`](checklist-repo-ia-ready.md) sobre un repo propio
  real, no solo sobre los ejemplos de juguete de este repo.
- Si tu equipo usa más de una herramienta de IA (Claude Code + Cursor, por ejemplo),
  revisa si tienes reglas duplicadas en dos sitios — es la fuente de desincronización
  más común. El patrón SSOT + proyecciones que aplica este mismo repo
  (`.agents/guidelines/` → `.cursor/rules/`) es la forma de evitarlo sin renunciar a
  ninguna herramienta; `herolabs-backend`/`herolabs-frontend` son la versión a
  escala de producción.
