# todo-list web

Frontend Next.js real, consumidor de `../api` (carpeta hermana). `npm install &&
npm run dev` y funciona — sin `.env`, sin mocks: la URL de la api está fijada en
`lib/api.js` (con `NEXT_PUBLIC_API_URL` como override opcional, no obligatorio).

## Stack

- Next.js 15 (App Router), React 19. Dependencias reales en `package.json` — sí
  hay que instalar (`npm install`), a diferencia de `../api`.

## Layout

```text
app/
├── layout.js           # Root layout, importa globals.css
├── globals.css         # Único fichero de estilos — sin librería de CSS
└── page.js             # Server component: pide los todos a lib/api.js y renderiza TodoApp
components/
└── TodoApp.js          # 'use client': estado + añadir/completar/borrar
lib/
└── api.js              # Único punto de fetch a ../api — URL fija, ver docs/decisiones.md
```

## Comandos

```bash
# 1. arranca la api (carpeta hermana), en otra terminal:
node ../api/src/main.js
# 2. instala y arranca este frontend:
npm install
npm run dev
```

Con la api corriendo en el puerto 4000 y el frontend en el 3000, la home lista los
todos, permite añadir uno, completarlo y borrarlo — de verdad, no simulado.

## Convenciones

- Una página (`app/page.js`) solo compone: pide datos a `lib/api.js` y renderiza
  `components/`. La interactividad (añadir/completar/borrar) vive en
  `TodoApp.js`, marcado `'use client'` — `page.js` sigue siendo un server
  component, sin `useState` ni manejadores de evento.
- Todo acceso a la api pasa por `lib/api.js` — ningún componente hace `fetch`
  directamente.
- Los estilos viven en `app/globals.css` (CSS plano, clases normales) — sin
  Tailwind ni CSS-in-JS, para no añadir dependencias a un ejemplo que ya
  funciona sin ellas.
- Identificadores en inglés en el código; el resto del repo está en español.

## DO NOT

- DO NOT hacer `fetch` a `../api` desde un componente o una página directamente —
  pasa siempre por `lib/api.js`.
- DO NOT añadir un `.env`/`.env.local` para esto — la URL por defecto de
  `lib/api.js` ya apunta a `../api` en local, sin configurar nada (ver
  [`docs/decisiones.md`](docs/decisiones.md)).
- DO NOT convertir `../api` + esto en un monorepo compartido — son dos proyectos
  independientes en carpetas hermanas bajo `todo-list/`.
