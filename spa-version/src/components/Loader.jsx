function Loader({ message = 'Cargando...' }) {
  return (
    <div className="loader">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  )
}

export default Loader
