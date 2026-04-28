// Next.js usa este archivo automáticamente como fallback de Suspense
// mientras los Server Components hacen sus fetches. Aparece durante
// las transiciones entre rutas.
export default function Loading() {
  return (
    <div className="loader">
      <div className="spinner" />
      <p>Cargando...</p>
    </div>
  )
}
