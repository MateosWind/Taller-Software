import { useState } from 'react'
import { api } from '../api'
import { pesos } from '../formato'

export default function Carrito({ carrito, onCarritoCambio, onPedidoConfirmado }) {
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState(null)
  const [confirmando, setConfirmando] = useState(false)

  if (!carrito) return <p className="estado">Cargando carrito...</p>

  const items = carrito.items

  const cambiarCantidad = (item, nueva) => {
    if (nueva < 1) return
    if (nueva > item.producto.stock) {
      setError(`No hay más stock disponible para ${item.producto.nombre}`)
      return
    }
    setError(null)
    api.cambiarCantidad(item.id, nueva)
      .then(onCarritoCambio)
      .catch((e) => setError(e.message))
  }

  const quitar = (item) => {
    api.quitarDelCarrito(item.id)
      .then(onCarritoCambio)
      .catch((e) => setError(e.message))
  }

  const confirmar = () => {
    setConfirmando(true)
    api.confirmarOrden(mensaje)
      .then(() => {
        setMensaje('')
        onCarritoCambio()
        onPedidoConfirmado()
      })
      .catch((e) => setError(e.message))
      .finally(() => setConfirmando(false))
  }

  if (items.length === 0) {
    return (
      <section>
        <h2>Tu carrito</h2>
        <p className="estado">El carrito está vacío. Agregá productos desde el catálogo.</p>
      </section>
    )
  }

  return (
    <section>
      <h2>Tu carrito</h2>
      {error && <p className="error">{error}</p>}

      <table className="tabla-carrito">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Precio</th>
            <th>Cantidad</th>
            <th>Subtotal</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.producto.nombre}</td>
              <td>{pesos(item.producto.precio)}</td>
              <td>
                <div className="cantidad">
                  <button onClick={() => cambiarCantidad(item, item.cantidad - 1)}>−</button>
                  <span>{item.cantidad}</span>
                  <button 
                    disabled={item.cantidad >= item.producto.stock}
                    onClick={() => cambiarCantidad(item, item.cantidad + 1)}>
                    +
                  </button>
                </div>
              </td>
              <td>{pesos(item.producto.precio * item.cantidad)}</td>
              <td>
                <button className="peligro" onClick={() => quitar(item)}>Quitar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="total">Total: {pesos(carrito.total)}</div>

      <div className="confirmacion">
        <label>
          Mensaje para el pedido (opcional)
          <textarea
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            rows={2}
            placeholder="Ej: dejar en portería, entregar después de las 18hs..."
          />
        </label>
        <button className="principal" disabled={confirmando} onClick={confirmar}>
          {confirmando ? 'Confirmando...' : 'Confirmar pedido'}
        </button>
      </div>
    </section>
  )
}
