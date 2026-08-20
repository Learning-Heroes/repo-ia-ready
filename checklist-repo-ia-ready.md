# Checklist · Repo IA-ready

Entregable de la sesión. Úsala sobre un repo real, propio o legacy — no hace falta
marcar todo de una vez. Orden recomendado si partes de cero: (1) `AGENTS.md` en la
raíz, (2) renombra los peores cajones desastre (`utils.js`, `helpers.js`...), (3)
coloca la documentación que ya exista junto al código que describe, (4) divide los
módulos más grandes, (5) si es monorepo, `AGENTS.md` por app/paquete. Valida con la
sección "Validación" de más abajo antes de seguir invirtiendo tiempo.

## Estructura y navegación

- [ ] Existe un `AGENTS.md` en la raíz del repo.
- [ ] Ese `AGENTS.md` tiene un índice ("JIT index") que apunta al `AGENTS.md` de
      cada app/paquete/módulo relevante, no todo el detalle metido en el mismo
      fichero.
- [ ] En monorepo: cada paquete/app tiene su propio `AGENTS.md`, no solo el de la
      raíz.
- [ ] Si usas Claude Code: existe `CLAUDE.md` con `@AGENTS.md` en la primera línea
      (no duplica reglas que ya están en `AGENTS.md`).
- [ ] Si usas más de una herramienta (Cursor + Claude Code, por ejemplo): las
      reglas viven en un solo sitio (`AGENTS.md` o `.agents/guidelines/`) y las
      demás son proyecciones que apuntan ahí — no copias sueltas que se
      desincronizan (ver [`.agents/README.md`](.agents/README.md) de este repo).
- [ ] El `AGENTS.md` de la raíz cabe en una lectura de menos de dos minutos. Si no
      cabe, el detalle debería estar en un `AGENTS.md` de módulo, no en el de raíz.

## Naming

- [ ] Ningún fichero se llama `utils.js`, `helpers.js`, `misc.js`, `common.js` o
      equivalente sin más calificación (`date-utils.js` sí vale; `utils.js` a
      secas no).
- [ ] Los nombres de función describen qué hacen sin tener que leer el cuerpo
      (`findUserOrThrow`, no `chk`).
- [ ] Identificadores en un único idioma en todo el repo (evita mezclar inglés y
      español en nombres de variables/funciones).

## Módulos

- [ ] Ningún fichero mezcla más de una responsabilidad clara (datos + reglas de
      negocio + presentación en el mismo sitio es la señal de alarma más común).
- [ ] Un módulo = una carpeta. Dentro de un único proyecto, sus convenciones viven
      en el `AGENTS.md` de ese proyecto — no le hace falta su propio
      `AGENTS.md`/`README.md`. Solo se gana uno propio cuando el módulo es, en sí,
      una app/paquete independiente dentro de un monorepo.
- [ ] Las dependencias entre módulos son explícitas (imports directos) y no hay
      ciclos.

## Documentación

- [ ] La documentación de un módulo vive junto al código de ese módulo, no en un
      wiki/Notion externo desincronizable.
- [ ] Existe al menos un documento tipo "por qué" (decisiones, supuestos,
      trade-offs) — no solo "qué hay" y "cómo se usa".
- [ ] Ningún documento hace referencia a comandos, ficheros o dependencias que ya
      no existen (deuda de documentación = peor que no tener documentación).

## Convenciones explícitas

- [ ] Las reglas "nunca hagas X" / "siempre pasa por Y" están escritas, no
      solo en la cabeza de quien las diseñó.
- [ ] Cada convención tiene al menos un ejemplo concreto (mal/bien), no solo una
      frase abstracta ("sigue buenas prácticas" no cuenta).
- [ ] Están documentados los comandos de verificación (test, build, lint, tipos) y
      qué se considera "hecho".

## Validación

Haz estas tres preguntas a un agente de código con el directorio de trabajo en el
repo que estás auditando, en orden, sin editarlas. Si las respuestas citan
ficheros/documentos concretos en vez de inventar o dar rodeos, la estructura está
haciendo su trabajo — puedes verlo primero en [`todo-list/api`](todo-list/api/AGENTS.md)
como referencia de cómo deberían sonar las respuestas.

- [ ] **"¿Cómo se valida [la precondición X] antes de [la operación Y]?"** — pone a
      prueba si el agente cita el punto de validación directamente o tiene que
      rastrear varios ficheros con nombres genéricos para reconstruirlo.
- [ ] **"Quiero añadir el campo `Z`. ¿Qué ficheros tengo que tocar?"** — pone a
      prueba si el radio de cambio es localizable a partir del `AGENTS.md` y el
      layout del proyecto.
- [ ] **"¿Qué pasa si [el caso límite conocido del dominio]?"** — pone a prueba si
      esa decisión está documentada (un `docs/decisiones.md`, un comentario "por
      qué") o si el agente tiene que inventar una garantía que no existe.
- [ ] Alguien que no escribió el código (persona o agente) puede encontrar dónde
      tocar para un cambio pequeño sin pedir ayuda a quien sí lo escribió.
