# .agents/

Fuente única de las reglas de agente de este repo. `AGENTS.md` (raíz) es el
índice corto; el detalle bloqueante vive aquí.

## Estructura

| Directorio | Propósito |
|---|---|
| `guidelines/` | Reglas BLOCKING (SSOT). Edítalas aquí primero, nunca en las proyecciones. |

## Proyecciones (solo lectura — no editar)

| Herramienta | Proyección |
|---|---|
| Cursor | `.cursor/rules/*.mdc` → apuntan a `.agents/guidelines/` |
| Claude Code | `CLAUDE.md` (raíz) → `@AGENTS.md` → enlaza aquí |

Este repo es pequeño a propósito: no replica el contrato de sincronización
(`SYNC.md`) ni el script de CI (`agents-check.mjs`) que sí existen en
`herolabs-backend/.agents/` (ver [`../deepening-kit.md`](../deepening-kit.md)) —
aquí bastan dos ficheros de guideline y sus dos proyecciones para enseñar el
patrón sin el aparato de producción completo.
