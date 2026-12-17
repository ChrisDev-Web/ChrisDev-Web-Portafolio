# Christhoper Sosa

Portafolio personal. Desarrollador de software, egresado de SENATI. Los Olivos, Lima, Perú.

## Cómo está hecho

React 19 sobre Vite 8. En `vite.config.js` están el plugin de React, Tailwind CSS 4 y la compresión gzip del build.

Es una sola página. El orden de las secciones vive en `src/nav.js` y se usa tanto en la barra como en el contenido:

Inicio, Sobre mí, Servicios, Proyectos, Experiencia, Tecnologías y Contacto.

La barra lleva el logo, los enlaces con icono, el cambio de tema y el botón de WhatsApp. En pantallas chicas las secciones salen en un panel lateral. El pie repite el logo, las secciones, los servicios, las tecnologías y el contacto.

El tema claro u oscuro se guarda en `localStorage` y se aplica con la clase `dark` en el `html` antes de pintar. El icono de la pestaña sigue el modo del navegador, no el interruptor del sitio. La fuente en uso es Plus Jakarta Sans.

## Stack

En la interfaz de hoy: Motion, Lucide, Simple Icons y `clsx`.

Instalado para las secciones que faltan:

- Interfaz: Embla Carousel, Yet Another React Lightbox, Inter y Manrope.
- Rutas y metadatos: React Router y React Helmet.
- Formularios: React Hook Form, Zod y los resolvers de Hook Form.
- Datos y estado: Axios, TanStack Query y Zustand.
- 3D: Three.js, React Three Fiber y Drei.
- Scroll, secciones y avisos: Lenis, React Intersection Observer, React CountUp y Sonner.
- Utilidades: `tailwind-merge` y `date-fns`.
- Código: ESLint y Prettier.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

## Contacto

Los Olivos, Lima, Perú.  
chris.dev.sosa.23@gmail.com
