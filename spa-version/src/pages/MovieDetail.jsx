import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getMovieById, IMG_BASE, IMG_BACKDROP } from '../services/tmdb.js'
import Loader from '../components/Loader.jsx'

function MovieDetail() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    setLoading(true)
    setError(null)
    getMovieById(id)
      .then((data) => {
        if (!cancelled) setMovie(data)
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
  }, [id])

  if (loading) return <Loader message="Cargando detalle..." />
  if (error) return <p className="error">⚠️ {error}</p>
  if (!movie) return null

  const poster = movie.poster_path ? `${IMG_BASE}${movie.poster_path}` : null
  const backdrop = movie.backdrop_path ? `${IMG_BACKDROP}${movie.backdrop_path}` : null

  return (
    <article className="movie-detail">
      {backdrop && (
        <div
          className="movie-detail-backdrop"
          style={{ backgroundImage: `url(${backdrop})` }}
        />
      )}
      <div className="movie-detail-content">
        {poster && <img src={poster} alt={movie.title} className="movie-detail-poster" />}
        <div className="movie-detail-info">
          <h1>{movie.title}</h1>
          {movie.tagline && <p className="tagline">«{movie.tagline}»</p>}
          <p className="rating">
            ⭐ {movie.vote_average?.toFixed(1)} / 10 ({movie.vote_count} votos)
          </p>
          <p><strong>Fecha de estreno:</strong> {movie.release_date || 'Desconocida'}</p>
          <p><strong>Duración:</strong> {movie.runtime ? `${movie.runtime} min` : 'No disponible'}</p>
          {movie.genres?.length > 0 && (
            <p>
              <strong>Géneros:</strong>{' '}
              {movie.genres.map((g) => g.name).join(', ')}
            </p>
          )}
          <h2>Sinopsis</h2>
          <p>{movie.overview || 'Esta película no tiene sinopsis disponible.'}</p>
          <Link to="/" className="back-link">← Volver al inicio</Link>
        </div>
      </div>
    </article>
  )
}

export default MovieDetail
