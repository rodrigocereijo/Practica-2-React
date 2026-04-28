import Link from 'next/link'
import Image from 'next/image'
import { getMovieById, IMG_BASE, IMG_BACKDROP } from '@/lib/tmdb'

// Metadata dinámica: el título de la pestaña del navegador y los meta
// de redes sociales se generan a partir del id, en el servidor. Esto es
// imposible (o muy doloroso) en una SPA pura.
export async function generateMetadata({ params }) {
  try {
    const movie = await getMovieById(params.id)
    return {
      title: `${movie.title} · Movies SSR`,
      description: movie.overview?.slice(0, 160) || 'Detalle de película',
    }
  } catch {
    return { title: 'Película no encontrada · Movies SSR' }
  }
}

export default async function MovieDetailPage({ params }) {
  let movie = null
  let error = null

  try {
    movie = await getMovieById(params.id)
  } catch (e) {
    error = e.message
  }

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
        {poster && (
          <Image
            src={poster}
            alt={movie.title}
            width={300}
            height={450}
            className="movie-detail-poster"
            priority
          />
        )}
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
          <Link href="/" className="back-link">← Volver al inicio</Link>
        </div>
      </div>
    </article>
  )
}
