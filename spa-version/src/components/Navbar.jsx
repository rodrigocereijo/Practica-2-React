import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return
    navigate(`/search?q=${encodeURIComponent(trimmed)}`)
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        🎬 Movies SPA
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

export default Navbar
