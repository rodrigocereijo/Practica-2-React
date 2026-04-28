import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { searchMovies } from '../services/tmdb.js'
import MovieGrid from '../components/MovieGrid.jsx'
import Loader from '../components/Loader.jsx'

function Search() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''

  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!query) {
      setMovies([])
      return
    }

    let cancelled = false
    setLoading(true)
    setError(null)

    searchMovies(query)
      .then((data) => {
        if (!cancelled) setMovies(data.results || [])
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [query])

  if (!query) {
    return (
      <section>
        <h1>Búsqueda</h1>
        <p>Usa la barra superior para buscar una película por título.</p>
      </section>
    )
  }

  return (
    <section>
      <h1>Resultados para «{query}»</h1>
      {loading && <Loader message="Buscando..." />}
      {error && <p className="error">⚠️ {error}</p>}
      {!loading && !error && (
        <MovieGrid
          movies={movies}
          emptyMessage={`No se encontraron películas para «${query}».`}
        />
      )}
    </section>
  )
}

export default Search
