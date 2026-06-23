import { useState, useEffect } from 'react'
import { api } from '../api'
import { pesos, fecha } from '../formato'

export default function Historial() {
  const [ordenes, setOrdenes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    api.historialOrdenes()
      .then(setOrdenes)
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false))
  }, [])

  if (cargando) return <p className="estado">Cargando pedidos...</p>
  if (error) return <p className="error">{error}</p>

  if (ordenes.length === 0) {
    return (
      <section>
        <h2>Mis pedidos</h2>
        <p className="estado">Todavía no realizaste ningún pedido.</p>
      </section>
    )
  }

  return (
    <section>
      <h2>Mis pedidos</h2>
      {ordenes.map((orden) => (
        <article key={orden.id} className="orden">
          <div className="orden-cabecera">
            <strong>Pedido #{orden.id}</strong>
            <span>{fecha(orden.fecha)}</span>
          </div>
          <ul>
            {orden.items.map((item) => (
              <li key={item.id}>
                {item.cantidad} × {item.nombreProducto} — {pesos(item.precioUnitario)}
              </li>
            ))}
          </ul>
          {orden.mensaje && <p className="orden-mensaje">“{orden.mensaje}”</p>}
          <div className="orden-total">Total: {pesos(orden.total)}</div>
        </article>
      ))}
    </section>
  )
}
