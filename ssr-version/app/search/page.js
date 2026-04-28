import { searchMovies } from '@/lib/tmdb'
import MovieGrid from '../components/MovieGrid.jsx'

// En App Router las páginas reciben `searchParams` directamente,
// así que la búsqueda se ejecuta en servidor en cuanto cambia la URL.
export default async function SearchPage({ searchParams }) {
  const query = (searchParams?.q || '').trim()

  if (!query) {
    return (
      <section>
        <h1>Búsqueda</h1>
        <p>Usa la barra superior para buscar una película por título.</p>
      </section>
    )
  }

  let movies = []
  let error = null

  try {
    const data = await searchMovies(query)
    movies = data.results || []
  } catch (e) {
    error = e.message
  }

  return (
    <section>
      <h1>Resultados para «{query}»</h1>
      {error ? (
        <p className="error">⚠️ {error}</p>
      ) : (
        <MovieGrid
          movies={movies}
          emptyMessage={`No se encontraron películas para «${query}».`}
        />
      )}
    </section>
  )
}
