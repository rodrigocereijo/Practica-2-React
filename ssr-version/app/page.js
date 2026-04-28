import { getPopularMovies } from '@/lib/tmdb'
import MovieGrid from './components/MovieGrid.jsx'

// Esta función se ejecuta en el SERVIDOR. El HTML que llega al navegador
// ya viene con las películas pintadas. No hay parpadeo de "cargando" inicial.
export default async function HomePage() {
  let movies = []
  let error = null

  try {
    const data = await getPopularMovies()
    movies = data.results || []
  } catch (e) {
    error = e.message
  }

  return (
    <section>
      <h1>Películas populares</h1>
      {error ? (
        <p className="error">⚠️ {error}</p>
      ) : (
        <MovieGrid movies={movies} />
      )}
    </section>
  )
}
