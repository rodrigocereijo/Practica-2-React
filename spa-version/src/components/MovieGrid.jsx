import MovieCard from './MovieCard.jsx'

function MovieGrid({ movies, emptyMessage = 'No se encontraron películas.' }) {
  if (!movies || movies.length === 0) {
    return <p className="empty">{emptyMessage}</p>
  }

  return (
    <div className="movie-grid">
      {movies.map((m) => (
        <MovieCard key={m.id} movie={m} />
      ))}
    </div>
  )
}

export default MovieGrid
