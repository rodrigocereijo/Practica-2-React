# Práctica 2 de React — Aplicación de Películas (SPA + SSR)

Práctica de la asignatura **Desarrollo Front con Frameworks I** (Unidades 5 y 6). Consiste en construir una misma aplicación de exploración de películas dos veces, una con cada enfoque, para comparar las diferencias entre ambos modelos de renderizado.

La fuente de datos en ambos casos es la API pública de [The Movie Database (TMDB)](https://www.themoviedb.org/).

## Funcionalidades comunes

- 🏠 **Inicio**: listado de películas populares.
- 🎬 **Detalle**: ficha con título, sinopsis, calificación, géneros, duración y fecha de estreno.
- 🔍 **Búsqueda**: filtro por título a través de la barra superior.
- 🧭 **Navegación**: barra siempre visible con enlace al inicio y buscador.

## Estructura del repositorio

```
.
├── spa-version/    → Versión Single Page Application con React Router DOM
└── ssr-version/    → Versión con Server Side Rendering en Next.js (App Router)
```

Cada subcarpeta tiene su propio `README.md` con instrucciones detalladas, su `package.json` y su `.env.example`. Se pueden ejecutar de forma totalmente independiente.

## Cómo arrancar cada proyecto

### Versión SPA (React Router DOM)

```bash
cd spa-version
npm install
cp .env.example .env       # añade tu API key de TMDB
npm run dev                # http://localhost:3000
```

### Versión SSR (Next.js)

```bash
cd ssr-version
npm install
cp .env.example .env.local # añade tu API key de TMDB
npm run dev                # http://localhost:3000
```

> Como ambos proyectos arrancan en el puerto 3000 por defecto, conviene levantarlos uno cada vez (o cambiar el puerto a uno con `--port`).

## Cómo conseguir la API key de TMDB

1. Crear cuenta gratuita en https://www.themoviedb.org/
2. Ir a `Settings → API`
3. Solicitar una clave de tipo "Developer" (es gratuita y se aprueba al instante)
4. Copiar el campo **API Key (v3 auth)** al archivo `.env` o `.env.local` correspondiente

## Diferencias clave entre las dos versiones

| Aspecto | SPA con React Router | SSR con Next.js |
|---------|---------------------|-----------------|
| Renderizado | En el navegador, después de cargar el JS | En el servidor, antes de enviar HTML |
| Enrutado | `react-router-dom` (cliente) | Sistema de archivos `app/` (servidor + cliente) |
| API key | Va en el bundle (visible) | Vive solo en el servidor |
| SEO inicial | HTML vacío hasta que ejecuta JS | HTML completo de entrada |
| Metadata por ruta | Manual con `useEffect` | `generateMetadata` por página |
| Estado del input de búsqueda | `useState` + `useNavigate` | `useState` + `useRouter` (en Client Component) |
| Caché de respuestas | A mano | Integrada en `fetch` con `revalidate` |

## Autoría

Práctica académica realizada para Universidad Europea — Desarrollo Front con Frameworks I.
