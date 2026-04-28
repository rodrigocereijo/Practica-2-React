import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <p>La página que buscas no existe.</p>
      <Link href="/">Volver al inicio</Link>
    </section>
  )
}
