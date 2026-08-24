# Portafolio — Jesús David Rodríguez Serrano

Portafolio profesional de desarrollador Full Stack. React + Vite + Tailwind CSS v4 + Framer Motion + lucide-react.

## Desarrollo

```bash
npm install
npm run dev
```

## Build de producción

```bash
npm run build
npm run preview   # sirve dist/ localmente para verificar el build
```

## Despliegue en Vercel

El proyecto está listo para desplegarse tal cual (framework Vite auto-detectado).
`vercel.json` incluye el rewrite necesario para que las rutas de React Router
(por ejemplo `/projects/auligo`) funcionen al recargar o entrar directo por URL.

```bash
npm i -g vercel
vercel
```

## Estructura

```
src/
  assets/        Imágenes (foto de perfil, etc.)
  components/
    background/  Fondo decorativo (aurora, grid, grano)
    icons/       Íconos de marca (GitHub, LinkedIn) no incluidos en lucide-react
    layout/      Navbar, Footer, barra de progreso de scroll
    ui/          Botón, tarjetas, reveal-on-scroll, badges, etc.
  data/          Fuente de datos editable (perfil, proyectos, stack, experiencia)
  hooks/         Hooks reutilizables (scroll spy, reduced motion, etc.)
  pages/         Home y el case study de Auligo (/projects/auligo)
  sections/      Cada sección de la home (Hero, Sobre mí, Proyectos, ...)
  utils/         Helpers (cn, mapa de íconos)
```

## Pendientes / placeholders a reemplazar

Todo lo que falta está marcado explícitamente en el código, sin datos inventados:

- **CV**: coloca el PDF en `public/cv/cv-jesus-rodriguez.pdf` y cambia
  `resumeAvailable` a `true` en [src/data/profile.js](src/data/profile.js).
- **Capturas de Auligo**: agrega imágenes en `src/assets/projects/` y referencia
  las rutas en `image` / `gallery` dentro de [src/data/projects.js](src/data/projects.js).
- **URL pública / repositorio de Auligo**: completa `liveUrl` / `githubUrl` en
  el mismo archivo — los botones correspondientes aparecen solos en cuanto
  tengan valor.
- **Segundo proyecto**: agrega un objeto nuevo al array `projects` en
  [src/data/projects.js](src/data/projects.js); la tarjeta "Próximamente" se
  reemplaza automáticamente por el proyecto real.

## Notas de accesibilidad y rendimiento

- Respeta `prefers-reduced-motion`: las animaciones se reducen/desactivan a nivel CSS global y en cada componente animado.
- Fondo decorativo (aurora, grid, grano) es CSS/SVG estático, sin canvas ni video.
- Navegación por teclado y `focus-visible` en todos los elementos interactivos.
