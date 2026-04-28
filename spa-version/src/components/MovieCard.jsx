import { Link } from 'react-router-dom'
import { IMG_BASE } from '../services/tmdb.js'

function MovieCard({ movie }) {
  const poster = movie.poster_path
    ? `${IMG_BASE}${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=Sin+imagen'

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <img src={poster} alt={movie.title} loading="lazy" />
      <div className="movie-card-info">
        <h3>{movie.title}</h3>
        <p className="rating">⭐ {movie.vote_average?.toFixed(1) ?? '—'}</p>
      </div>
    </Link>
  )
}

export default MovieCard
