import Navbar from './components/Navbar.jsx'
import './globals.css'

export const metadata = {
  title: 'Movies SSR',
  description: 'Aplicación de películas con renderizado en servidor (Next.js)',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <div className="app">
          <Navbar />
          <main className="container">{children}</main>
          <footer className="footer">
            <p>Datos proporcionados por TMDB · Práctica 2 de React</p>
          </footer>
        </div>
      </body>
    </html>
  )
}
