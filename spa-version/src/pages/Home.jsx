import { useEffect, useState } from 'react'
import { getPopularMovies } from '../services/tmdb.js'
import MovieGrid from '../components/MovieGrid.jsx'
import Loader from '../components/Loader.jsx'

function Home() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    setLoading(true)
    getPopularMovies()
      .then((data) => {
        if (!cancelled) setMovies(data.results || [])
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    // Pequeña limpieza por si el usuario cambia de ruta antes de que termine la fetch
    return () => {
      cancelled = true
    }
  }, [])

  if (loading) return <Loader message="Cargando películas populares..." />
  if (error) return <p className="error">⚠️ {error}</p>

  return (
    <section>
      <h1>Películas populares</h1>
      <MovieGrid movies={movies} />
    </section>
  )
}

export default Home
