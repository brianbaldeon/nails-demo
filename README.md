# Demos de landing para estudios de uñas

Tres demos con WhatsApp (`wa.me`, sin backend), Instagram, links de pago de Mercado Pago para los cursos y mapa de Google.

| Demo | Stack | Estilo | Correr |
|---|---|---|---|
| `demo-1-astro` — **Lumière Nails** | Astro + Tailwind 4, astro-icon (Iconify), `<Image>` de Astro | Minimalista crema/marrón (modelo "Nails by Jade") | `npm run dev` → http://localhost:4321 |
| `demo-2-react` — **Rosé Studio** | Vite + React + Tailwind 4, react-router (View Transitions), framer-motion, yet-another-react-lightbox, lucide-react | Editorial rosa/malva (modelo "Nail studio"), 3 páginas: inicio, galería y cursos | `npm run dev` → http://localhost:5173 |
| `demo-3-next` — **Atelier Noir** | Next.js 16 (export estático) + shadcn/ui (Button, Card, Accordion, Tabs, Carousel/Embla, Badge, Sheet), motion, lightbox, react-icons, next/font | Lujo espresso + champagne | `npm run dev` → http://localhost:3000 |

Las tres compilan a un sitio estático (`npm run build`): `dist/` (demos 1 y 2) u `out/` (demo 3). Se pueden subir a Cloudflare Pages, Netlify o Vercel.

## Qué editar en cada demo
Todo el contenido está en un solo archivo:
- Demo 1: `src/data/site.ts`
- Demo 2: `src/data/site.ts`
- Demo 3: `lib/site.ts`

Ahí están el número de WhatsApp (formato `549...`, sin `+`), el mensaje que se carga por defecto, el usuario de Instagram, los servicios y precios, los cursos con su `payLink` de Mercado Pago, el `mapEmbed` de Google Maps, los horarios, las reseñas y las preguntas frecuentes.

**Cloudflare Web Analytics (demo 1):** pegá el token en `cfAnalyticsToken` y el script se agrega solo.

## Fotos
Las imágenes actuales son **placeholders** generados (uñas ilustradas). Para usar fotos reales, reemplazalas manteniendo el mismo nombre de archivo:
- Demo 1: `src/assets/img/*.webp`. Astro las optimiza solo, así que pueden ser jpg/png si cambiás la extensión en el import.
- Demo 2: poné las originales en `src/assets/raw/` y corré `npm run optimize`. Las convierte a WebP comprimido en `src/assets/img/`.
- Demo 3: `public/images/*.webp`. Subilas ya comprimidas en WebP, porque el export estático no optimiza imágenes.

Archivos: `hero`, `studio`, `about`, `contact`, `gallery-01…12`, `service-1…6`, `team-1…4`, `course-1…3`.

## Calidad de código (demo 3)
`npm run lint` (ESLint) y `npm run format` (Prettier + prettier-plugin-tailwindcss, que ordena las clases).
