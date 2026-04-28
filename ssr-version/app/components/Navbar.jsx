'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'

// 'use client' es necesario porque manejamos estado del input y
// disparamos navegación programática. La barra superior es la única
// pieza interactiva de la app, todo lo demás es servidor.
export default function Navbar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return
    router.push(`/search?q=${encodeURIComponent(trimmed)}`)
  }

  return (
    <nav className="navbar">
      <Link href="/" className="navbar-brand">
        🎬 Movies SSR
      </Link>
      <form onSubmit={handleSubmit} className="navbar-search">
        <input
          type="text"
          placeholder="Buscar película por título..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Buscar"
        />
        <button type="submit">Buscar</button>
      </form>
    </nav>
  )
}
