// Punto unico desde donde hablamos con la API del backend.
// Si cambia el puerto o la URL base solo hay que tocarlo aca.
const BASE = 'http://localhost:8080/api'

async function pedir(url, opciones) {
  const resp = await fetch(BASE + url, {
    headers: { 'Content-Type': 'application/json' },
    ...opciones,
  })

  if (!resp.ok) {
    // intentamos leer el mensaje de error que manda el backend
    let detalle = 'Error en la peticion'
    try {
      const cuerpo = await resp.json()
      detalle = cuerpo.error || detalle
    } catch (e) {
      // la respuesta no traia JSON, dejamos el mensaje generico
    }
    throw new Error(detalle)
  }

  if (resp.status === 204) return null
  return resp.json()
}

export const api = {
  // productos
  listarProductos: () => pedir('/productos'),
  verProducto: (id) => pedir(`/productos/${id}`),
  crearProducto: (p) => pedir('/productos', { method: 'POST', body: JSON.stringify(p) }),
  actualizarProducto: (id, p) => pedir(`/productos/${id}`, { method: 'PUT', body: JSON.stringify(p) }),
  eliminarProducto: (id) => pedir(`/productos/${id}`, { method: 'DELETE' }),

  // carrito
  verCarrito: () => pedir('/carrito'),
  agregarAlCarrito: (productoId, cantidad) =>
    pedir('/carrito/items', { method: 'POST', body: JSON.stringify({ productoId, cantidad }) }),
  cambiarCantidad: (itemId, cantidad) =>
    pedir(`/carrito/items/${itemId}`, { method: 'PUT', body: JSON.stringify({ cantidad }) }),
  quitarDelCarrito: (itemId) => pedir(`/carrito/items/${itemId}`, { method: 'DELETE' }),

  // ordenes
  confirmarOrden: (mensaje) => pedir('/ordenes', { method: 'POST', body: JSON.stringify({ mensaje }) }),
  historialOrdenes: () => pedir('/ordenes'),
}
