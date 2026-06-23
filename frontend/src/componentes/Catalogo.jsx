import { useState, useEffect } from 'react'
import { api } from '../api'
import { pesos } from '../formato'
import FormularioProducto from './FormularioProducto'

export default function Catalogo({ carrito, onCarritoCambio }) {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [aviso, setAviso] = useState(null)
  const [modoAdmin, setModoAdmin] = useState(false)
  const [enEdicion, setEnEdicion] = useState(null) // producto que se esta editando, o null

  const cargar = () => {
    setCargando(true)
    api.listarProductos()
      .then((data) => { setProductos(data); setError(null) })
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false))
  }

  useEffect(() => {
    cargar()
  }, [])

  const agregar = (producto) => {
    api.agregarAlCarrito(producto.id, 1)
      .then(() => {
        setAviso(`"${producto.nombre}" agregado al carrito`)
        onCarritoCambio()
        setTimeout(() => setAviso(null), 2000)
      })
      .catch((e) => setError(e.message))
  }

  const borrar = (producto) => {
    if (!confirm(`¿Eliminar "${producto.nombre}" del catálogo?`)) return
    api.eliminarProducto(producto.id)
      .then(cargar)
      .catch((e) => setError(e.message))
  }

  const guardado = () => {
    setEnEdicion(null)
    cargar()
  }

  const obtenerCantidadEnCarrito = (productoId) => {
    if (!carrito || !carrito.items) return 0
    const item = carrito.items.find((i) => i.producto.id === productoId)
    return item ? item.cantidad : 0
  }

  if (cargando) return <p className="estado">Cargando productos...</p>

  return (
    <section>
      <div className="barra-seccion">
        <h2>Productos</h2>
        <button className="link" onClick={() => { setModoAdmin(!modoAdmin); setEnEdicion(null) }}>
          {modoAdmin ? 'Ver como cliente' : 'Administrar catálogo'}
        </button>
      </div>

      {error && <p className="error">{error}</p>}
      {aviso && <p className="aviso">{aviso}</p>}

      {modoAdmin && (
        <FormularioProducto
          producto={enEdicion}
          onGuardado={guardado}
          onCancelar={() => setEnEdicion(null)}
        />
      )}

      <div className="grilla">
        {productos.map((p) => {
          const cantidadEnCarrito = obtenerCantidadEnCarrito(p.id)
          const stockDisponible = p.stock - cantidadEnCarrito
          return (
            <article key={p.id} className="tarjeta">
              {p.imagenUrl && <img src={p.imagenUrl} alt={p.nombre} />}
              <div className="tarjeta-cuerpo">
                <span className="categoria">{p.categoria}</span>
                <h3>{p.nombre}</h3>
                <p className="descripcion">{p.descripcion}</p>
                <p className="precio">{pesos(p.precio)}</p>
                <p className="stock">{stockDisponible > 0 ? `${stockDisponible} en stock` : 'Sin stock'}</p>

                {modoAdmin ? (
                  <div className="acciones-admin">
                    <button onClick={() => setEnEdicion(p)}>Editar</button>
                    <button className="peligro" onClick={() => borrar(p)}>Eliminar</button>
                  </div>
                ) : (
                  <button
                    className="principal"
                    disabled={stockDisponible <= 0}
                    onClick={() => agregar(p)}>
                    Agregar al carrito
                  </button>
                )}
              </div>
            </article>
          )
        })}
      </div>

      {productos.length === 0 && <p className="estado">No hay productos en el catálogo.</p>}
    </section>
  )
}
