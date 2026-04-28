# 🎬 Movies SPA — Versión React Router DOM

Versión Single Page Application de la práctica. Toda la navegación ocurre en el cliente: React Router DOM intercepta los cambios de URL y monta el componente correspondiente sin pedir nada nuevo al servidor.

## Stack

- **React 18** con Vite como bundler
- **React Router DOM 6** para el enrutamiento del lado cliente
- **TMDB API** como fuente de datos
- CSS plano (sin frameworks) para mantener el foco en React

## Requisitos previos

- Node.js 18 o superior
- Una API key gratuita de TMDB. La consigues registrándote en https://www.themoviedb.org/ y entrando en `Configuración → API`.

## Cómo ponerlo en marcha

1. Instala las dependencias:
   ```bash
   npm install
   ```

2. Crea un archivo `.env` a partir del ejemplo y pega tu API key:
   ```bash
   cp .env.example .env
   ```
   ```env
   VITE_TMDB_API_KEY=aquí_tu_clave
   ```

3. Arranca el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   La app se abrirá en `http://localhost:3000`.

4. Para generar el build de producción:
   ```bash
   npm run build
   npm run preview
   ```

## Rutas

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/` | `Home` | Películas populares del momento |
| `/movie/:id` | `MovieDetail` | Detalle de una película concreta |
| `/search?q=...` | `Search` | Resultados de búsqueda por título |

## Estructura del proyecto

```
src/
├── main.jsx              # Punto de entrada, monta BrowserRouter
├── App.jsx               # Definición de rutas y layout
├── components/
│   ├── Navbar.jsx        # Barra superior con buscador
│   ├── MovieCard.jsx     # Tarjeta individual de película
│   ├── MovieGrid.jsx     # Cuadrícula reutilizable
│   └── Loader.jsx        # Indicador de carga
├── pages/
│   ├── Home.jsx          # Listado de populares
│   ├── MovieDetail.jsx   # Vista de detalle
│   ├── Search.jsx        # Resultados de búsqueda
│   └── NotFound.jsx      # Página 404
├── services/
│   └── tmdb.js           # Cliente HTTP centralizado para TMDB
└── styles/
    └── global.css        # Estilos globales
```

## Decisiones de diseño

- **Servicio centralizado** (`services/tmdb.js`): toda comunicación con TMDB pasa por ahí. Si en el futuro cambiamos de API o añadimos caché, solo se toca un archivo.
- **Cancelación de fetches**: cada `useEffect` que dispara una petición usa una bandera `cancelled` para evitar `setState` sobre componentes desmontados (típico cuando el usuario navega rápido entre rutas).
- **`useSearchParams` en `/search`**: la query se lee de la URL, así la búsqueda es compartible y el botón "atrás" funciona como uno espera.
- **Variables de entorno con prefijo `VITE_`**: Vite solo expone al bundle las variables que empiecen así, lo cual es la convención correcta.

## Limitaciones conocidas (SPA puro)

- **SEO**: el HTML inicial está vacío, los buscadores que no ejecutan JS verán una página en blanco.
- **First Contentful Paint**: el usuario espera a que descargue y ejecute JS antes de ver nada.

Justo estas dos limitaciones son las que motivan la versión SSR con Next.js que está en la carpeta hermana.
