# Diego Correa — Portfolio

Portafolio profesional construido con Next.js App Router, React, TypeScript y Tailwind CSS.

## Propósito

Presentar proyectos reales, explicar capacidades profesionales y ofrecer una fuente pública y estructurada para asistentes digitales.

## Desarrollo

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev`: servidor local.
- `npm run lint`: ESLint.
- `npm run typecheck`: comprobación TypeScript.
- `npm run build`: build de producción.
- `npm run check`: lint, typecheck y build en secuencia.

## Estructura principal

- `app/`: rutas y metadata.
- `components/PortfolioHome.tsx`: página principal.
- `components/SiteChrome.tsx`: navegación pública, excluida del admin.
- `lib/portfolio.ts`: fuente central del contenido público.
- `app/ai-knowledge`: contenido estructurado para asistentes.
- `app/api/knowledge`: endpoint JSON público para integraciones.
- `app/llms.txt`: índice de contenido legible por modelos.
- `app/sitemap.ts` y `app/robots.ts`: SEO técnico.

## Ramas

- `main`: producción.
- `developer`: desarrollo activo.
- `pruebas`: validación previa a producción (si se necesita).

Los cambios se desarrollan en `developer`; la promoción a `main` se realiza solo después de validar el bloque completo.

## Contenido y veracidad

Los proyectos indican su estado. No todos están publicados ni disponibles comercialmente. Las fichas describen trabajo en desarrollo, MVP, investigación o laboratorio según corresponda.

## Imágenes

Los espacios visuales actuales son composiciones CSS temporales. Las imágenes finales se generarán e integrarán en la última fase, después de cerrar contenido y layout.
