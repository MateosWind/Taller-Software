import { useState, useEffect } from 'react'
import { api } from '../api'

const VACIO = {
  nombre: '',
  descripcion: '',
  categoria: '',
  precio: '',
  stock: '',
  imagenUrl: '',
  activo: true,
}

// Sirve para crear un producto nuevo o editar uno existente.
// Si recibe la prop "producto" arranca con esos datos cargados.
export default function FormularioProducto({ producto, onGuardado, onCancelar }) {
  const [datos, setDatos] = useState(VACIO)
  const [error, setError] = useState(null)
  const editando = Boolean(producto)

  useEffect(() => {
    setDatos(producto ? { ...producto } : VACIO)
    setError(null)
  }, [producto])

  const cambio = (campo) => (e) => {
    setDatos({ ...datos, [campo]: e.target.value })
  }

  const enviar = (e) => {
    e.preventDefault()
    const payload = {
      ...datos,
      precio: parseFloat(datos.precio),
      stock: parseInt(datos.stock, 10),
    }

    const accion = editando
      ? api.actualizarProducto(producto.id, payload)
      : api.crearProducto(payload)

    accion
      .then(() => {
        setDatos(VACIO)
        onGuardado()
      })
      .catch((err) => setError(err.message))
  }

  return (
    <form className="formulario" onSubmit={enviar}>
      <h3>{editando ? `Editar: ${producto.nombre}` : 'Nuevo producto'}</h3>
      {error && <p className="error">{error}</p>}

      <label>
        Nombre
        <input value={datos.nombre} onChange={cambio('nombre')} required />
      </label>

      <label>
        Categoría
        <input value={datos.categoria} onChange={cambio('categoria')} required />
      </label>

      <label>
        Descripción
        <textarea value={datos.descripcion} onChange={cambio('descripcion')} rows={2} />
      </label>

      <div className="fila">
        <label>
          Precio
          <input type="number" step="0.01" min="0" value={datos.precio} onChange={cambio('precio')} required />
        </label>
        <label>
          Stock
          <input type="number" min="0" value={datos.stock} onChange={cambio('stock')} required />
        </label>
      </div>

      <label>
        URL de imagen
        <input value={datos.imagenUrl} onChange={cambio('imagenUrl')} placeholder="https://..." />
      </label>

      <div className="acciones-form">
        <button type="submit" className="principal">
          {editando ? 'Guardar cambios' : 'Crear producto'}
        </button>
        {editando && (
          <button type="button" onClick={onCancelar}>Cancelar</button>
        )}
      </div>
    </form>
  )
}
