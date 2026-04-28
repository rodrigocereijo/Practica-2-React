import Link from 'next/link'
import Image from 'next/image'
import { IMG_BASE } from '@/lib/tmdb'

// Sin 'use client' → es un Server Component. No necesita JS en el navegador.
export default function MovieCard({ movie }) {
  const poster = movie.poster_path
    ? `${IMG_BASE}${movie.poster_path}`
    : null

  return (
    <Link href={`/movie/${movie.id}`} className="movie-card">
      {poster ? (
        <Image
          src={poster}
          alt={movie.title}
          width={500}
          height={750}
          sizes="(max-width: 700px) 50vw, 200px"
        />
      ) : (
        <div className="no-poster">Sin imagen</div>
      )}
      <div className="movie-card-info">
        <h3>{movie.title}</h3>
        <p className="rating">⭐ {movie.vote_average?.toFixed(1) ?? '—'}</p>
      </div>
    </Link>
  )
}
