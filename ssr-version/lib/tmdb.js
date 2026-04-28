// Mismo cliente de TMDB pero pensado para correr en el servidor.
// Aquí la API key NO se expone al cliente porque la variable no
// lleva prefijo NEXT_PUBLIC_.

const API_KEY = process.env.TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'
const LANG = 'es-ES'

export const IMG_BASE = 'https://image.tmdb.org/t/p/w500'
export const IMG_BACKDROP = 'https://image.tmdb.org/t/p/w1280'

async function request(endpoint, params = {}, revalidate = 3600) {
  const url = new URL(`${BASE_URL}${endpoint}`)
  url.searchParams.set('api_key', API_KEY)
  url.searchParams.set('language', LANG)
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null) url.searchParams.set(k, v)
  })

  // Aprovechamos el fetch extendido de Next.js para cachear en el servidor.
  // Las búsquedas no se cachean (revalidate: 0) porque son volátiles.
  const res = await fetch(url, {
    next: { revalidate },
  })

  if (!res.ok) {
    throw new Error(`Error ${res.status} al llamar a TMDB`)
  }
  return res.json()
}

export const getPopularMovies = (page = 1) =>
  request('/movie/popular', { page }, 3600)

export const getMovieById = (id) =>
  request(`/movie/${id}`, {}, 3600)

export const searchMovies = (query, page = 1) =>
  request('/search/movie', { query, page }, 0)
