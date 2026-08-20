# Principios IA-ready (BLOCKING)

Fuente única de los cuatro principios de este repo: naming descriptivo, módulos
pequeños con una responsabilidad, documentación junto al código, convenciones
explícitas. Cualquier proyección (`.cursor/rules/*.mdc`) cita estas reglas, no las
reinventa.

## DO NOT usar nombres de fichero/función que no dicen qué hacen

BAD: `utils.js`, `helpers.js`, `misc.js` con funciones como `chk`, `mk`, `fin`.

GOOD: `users.service.js` con `createUser`, `userExists`, `findUserOrThrow`.

## DO NOT mezclar más de una responsabilidad en el mismo fichero

Datos + reglas de negocio + presentación en el mismo sitio es la señal de alarma.
Un módulo = una carpeta, con su store/service/types (backend) o su
página/componente/lib (frontend) en ficheros separados.

## DO NOT documentar lejos del código que describe

Un wiki o Notion externo no lo lee un agente salvo que tenga un MCP conectado a
propósito, y aun así es una llamada de herramienta extra. La documentación de un
módulo vive en el propio directorio del módulo.

## DO NOT dejar una convención sin escribir

"Nunca importes el store directamente, pasa por el service" no cuenta si solo
está en la cabeza de quien lo diseñó. Escríbela en el `AGENTS.md` del proyecto,
con un ejemplo de qué SÍ y qué NO.

---

## Validación (autocomprobación antes de dar una respuesta)

- ¿El nombre que estoy citando o proponiendo dice qué hace sin abrir el fichero?
- ¿Estoy leyendo el `AGENTS.md` más cercano al código que voy a tocar, o estoy
  adivinando la convención?
- ¿La decisión que estoy asumiendo (concurrencia, validación, formato) está
  escrita en algún `docs/decisiones.md`, o me la estoy inventando?
