# TrackFlow · Talent Pipeline Tracker (Hito 3)

Herramienta interna del equipo de **People & Talent de TrackFlow** para gestionar el proceso de selección del puesto **Asistente de Dirección (Sede Zaragoza)**. Reemplaza la hoja de Excel compartida: cada cambio queda guardado en la API y nadie sobreescribe el trabajo de otra persona.

Construida con **Next.js (App Router) + React + TypeScript + Tailwind**, sin librerías de estado global.

## Funcionalidades (v1.0.0)

- **Listado** (`/`): nombre, email, puesto, estado, etapa y fecha de aplicación.
- **Filtros por estado y etapa** con query params (`?status=…&stage=…`), y **búsqueda** por nombre o email (`?search=…`, con debounce), sin recargar la página.
- **Detalle** (`/candidates/[id]`): todos los datos, cambio de estado y etapa con un solo clic (`PATCH`), y notas internas (listar, añadir, eliminar).
- **Alta** (`/candidates/new`, `POST`) y **edición** (`/candidates/[id]/edit`, `PUT`) con validación antes de enviar y feedback de éxito o error.
- Estados de **carga, éxito y error** visibles en todas las operaciones.
- Etiquetas legibles del contexto de TrackFlow: los valores crudos de la API nunca aparecen en la interfaz.

## Cómo correrlo

```bash
cd uis/talent-pipeline-tracker
npm install
cp .env.example .env.local
npm run dev   # http://localhost:3000
```

## Estructura

```
app/                    → rutas (App Router)
  page.tsx              → listado
  candidates/new/       → alta
  candidates/[id]/      → detalle
  candidates/[id]/edit/ → edición
components/             → piezas de interfaz (filtros, tabla, detalle, notas, formulario)
hooks/                  → useCandidates, useCandidate, useNotes (estado de carga/éxito/error)
services/tracker.ts     → todas las llamadas fetch a la API
types/candidate.ts      → tipos de los datos de la API
lib/labels.ts           → etiquetas de estado/etapa y formato de fechas
```

## Decisiones

- **Filtros en la URL:** se pueden compartir con un enlace y sobreviven a una recarga; además, ningún componente necesita recibirlos por props.
- **Notas solo en el detalle:** el listado no las pide ni las muestra.
- **Listados defensivos:** la spec no documenta la forma de `GET /records` ni de `GET /records/:id/notes`, así que el servicio acepta tanto un array como un objeto que lo envuelva.

## Roadmap

- v1.1: paginación del listado (la API soporta `page` y `limit`; hoy se piden hasta 200).
- v1.2: historial de cambios de estado/etapa y autor de cada nota.
- v1.3: autenticación para que solo el equipo de People acceda.
