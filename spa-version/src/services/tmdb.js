// Servicio centralizado para hablar con TMDB.
// De esta forma, si mañana cambiamos de API, solo tocamos este archivo.

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE_URL = 'https://api.themoviedb.org/3'
const LANG = 'es-ES'

export const IMG_BASE = 'https://image.tmdb.org/t/p/w500'
export const IMG_BACKDROP = 'https://image.tmdb.org/t/p/w1280'

async function request(endpoint, params = {}) {
  const url = new URL(`${BASE_URL}${endpoint}`)
  url.searchParams.set('api_key', API_KEY)
  url.searchParams.set('language', LANG)
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null) url.searchParams.set(k, v)
  })

  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`Error ${res.status} al llamar a TMDB`)
  }
  return res.json()
}

export const getPopularMovies = (page = 1) =>
  request('/movie/popular', { page })

export const getMovieById = (id) =>
  request(`/movie/${id}`)

export const searchMovies = (query, page = 1) =>
  request('/search/movie', { query, page })
