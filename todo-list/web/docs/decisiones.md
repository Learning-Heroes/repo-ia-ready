# Decisiones (por qué, no qué)

## Por qué la URL de la api está fija en `lib/api.js` y no en `.env`

El objetivo de este ejemplo es que arranque sin configurar nada: `node
../api/src/main.js` y `npm run dev` aquí, y ya funciona. Un `.env`/`.env.local`
habría sido más "realista" en el sentido de producción, pero añade un paso de
configuración que este ejemplo no necesita — `../api` siempre escucha en el
puerto 4000 en local. `NEXT_PUBLIC_API_URL` sigue disponible como override para
quien quiera apuntar a otro sitio, pero no es obligatorio.

## Por qué la interactividad está en un componente `'use client'` separado

`app/page.js` es un server component: hace el fetch inicial de los todos en el
servidor, sin JavaScript de cliente para eso. Añadir/completar/borrar necesita
estado y manejadores de evento, que no existen en un server component — de ahí
`components/TodoApp.js` con `'use client'` en la primera línea. Mezclar los dos en
el mismo fichero habría obligado a convertir toda la página en cliente,
perdiendo el fetch en servidor sin motivo.

## Por qué no hay Server Actions

Next.js 15 permite mutar datos con Server Actions en vez de `fetch` desde el
cliente. Se usa `fetch` a `lib/api.js` aquí porque `../api` ya es una API HTTP
independiente (no una función de servidor de este mismo proyecto) — las Server
Actions tienen sentido cuando el backend vive en el propio proyecto Next.js, que
no es el caso.
