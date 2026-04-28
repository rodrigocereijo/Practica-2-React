# 🎬 Movies SSR — Versión Next.js (App Router)

Versión con renderizado en servidor de la práctica. Cada página se construye en el servidor, lo que significa que el HTML que llega al navegador ya viene con el contenido pintado: mejor SEO, mejor "first paint" y posibilidad de cachear las respuestas de TMDB.

## Stack

- **Next.js 14** con App Router
- **React 18** (Server Components por defecto)
- **TMDB API** como fuente de datos (consumida en el servidor)
- CSS plano para mantener el foco en Next.js

## Requisitos previos

- Node.js 18.17 o superior (requisito de Next.js 14)
- Una API key gratuita de TMDB (https://www.themoviedb.org/settings/api)

## Cómo ponerlo en marcha

1. Instala las dependencias:
   ```bash
   npm install
   ```

2. Crea un archivo `.env.local` a partir del ejemplo y pega tu API key:
   ```bash
   cp .env.example .env.local
   ```
   ```env
   TMDB_API_KEY=aquí_tu_clave
   ```

   ⚠️ **Importante**: la variable NO lleva prefijo `NEXT_PUBLIC_` porque queremos que la API key viva solo en el servidor. El navegador nunca la verá.

3. Arranca el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   La app estará en `http://localhost:3000`.

4. Para probar el build de producción:
   ```bash
   npm run build
   npm start
   ```

## Rutas

| Ruta de URL | Archivo | Descripción |
|-------------|---------|-------------|
| `/` | `app/page.js` | Películas populares |
| `/movie/:id` | `app/movie/[id]/page.js` | Detalle de una película |
| `/search?q=...` | `app/search/page.js` | Resultados de búsqueda |

## Estructura del proyecto

```
app/
├── layout.js                  # Layout raíz (Navbar + footer)
├── page.js                    # Home (Server Component)
├── loading.js                 # Fallback de Suspense durante navegación
├── not-found.js               # Página 404
├── globals.css                # Estilos globales
├── components/
│   ├── Navbar.jsx             # Único Client Component (necesita estado)
│   ├── MovieCard.jsx          # Server Component
│   └── MovieGrid.jsx          # Server Component
├── movie/
│   └── [id]/
│       └── page.js            # Detalle dinámico (con generateMetadata)
└── search/
    └── page.js                # Búsqueda (lee searchParams en servidor)

lib/
└── tmdb.js                    # Cliente HTTP, solo se ejecuta en servidor
```

## Decisiones de diseño y por qué importan

- **API key en el servidor**: la variable `TMDB_API_KEY` no tiene prefijo `NEXT_PUBLIC_`, así que solo está disponible para el código que corre en Node. El cliente nunca la ve. En la versión SPA esto no era posible: la clave acababa en el bundle.
- **Server Components por defecto**: salvo la `Navbar`, ningún componente lleva `'use client'`. Eso significa que se renderizan en servidor y el JS que se manda al navegador es mínimo.
- **`generateMetadata` dinámico**: en `movie/[id]/page.js` el `<title>` y la descripción se generan a partir del contenido real de la película. Si compartes el enlace en WhatsApp o Twitter, la previsualización sale correcta. En la versión SPA esto era casi imposible.
- **Caché del fetch nativo**: la función `request` en `lib/tmdb.js` usa `next: { revalidate: 3600 }` para que TMDB no se machaque a peticiones. Las búsquedas, en cambio, usan `revalidate: 0` porque cada query es distinta.
- **`searchParams` como prop**: la página `/search` recibe `searchParams` directamente como prop. Es la forma idiomática en App Router y evita tener que usar `useSearchParams` (que sería un hook de cliente).
- **`next/image`**: las imágenes de TMDB pasan por el optimizador de Next.js, que las sirve en formatos modernos (AVIF, WebP) y con el tamaño correcto según el viewport.

## Comparación rápida con la versión SPA

| Aspecto | SPA (React Router) | SSR (Next.js) |
|---------|-------------------|---------------|
| Primer pintado | HTML vacío + JS descarga + fetch | HTML completo de entrada |
| SEO | Pobre por defecto | Bueno por diseño |
| API key | Expuesta en el bundle | Solo en servidor |
| Metadata por ruta | Manual con `useEffect` | `generateMetadata` nativo |
| Caché de la API | Habría que montarla | `fetch` con `revalidate` |
| JS enviado al cliente | Toda la app | Solo lo interactivo |
