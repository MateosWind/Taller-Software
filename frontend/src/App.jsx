import { useState, useEffect } from 'react'
import { api } from './api'
import Catalogo from './componentes/Catalogo'
import Carrito from './componentes/Carrito'
import Historial from './componentes/Historial'

export default function App() {
  const [seccion, setSeccion] = useState('catalogo')
  const [carrito, setCarrito] = useState(null)

  // Mantenemos el carrito en el componente padre para poder mostrar
  // la cantidad de items en el menu y pasarlo a las dos secciones.
  const refrescarCarrito = () => {
    api.verCarrito()
      .then(setCarrito)
      .catch((e) => console.error('No se pudo cargar el carrito', e))
  }

  useEffect(() => {
    refrescarCarrito()
  }, [])

  const cantidadItems = carrito
    ? carrito.items.reduce((acc, i) => acc + i.cantidad, 0)
    : 0

  return (
    <div className="contenedor">
      <header className="cabecera">
        <h1>🌱 EcoMarket</h1>
        <nav className="menu">
          <button
            className={seccion === 'catalogo' ? 'activo' : ''}
            onClick={() => setSeccion('catalogo')}>
            Catálogo
          </button>
          <button
            className={seccion === 'carrito' ? 'activo' : ''}
            onClick={() => setSeccion('carrito')}>
            Carrito {cantidadItems > 0 && <span className="badge">{cantidadItems}</span>}
          </button>
          <button
            className={seccion === 'historial' ? 'activo' : ''}
            onClick={() => setSeccion('historial')}>
            Mis pedidos
          </button>
        </nav>
      </header>

      <main>
        {seccion === 'catalogo' && <Catalogo carrito={carrito} onCarritoCambio={refrescarCarrito} />}
        {seccion === 'carrito' && (
          <Carrito
            carrito={carrito}
            onCarritoCambio={refrescarCarrito}
            onPedidoConfirmado={() => setSeccion('historial')}
          />
        )}
        {seccion === 'historial' && <Historial />}
      </main>

      <footer className="pie">
        EcoMarket — Taller de Construcción de Software · 1B 2026
      </footer>
    </div>
  )
}
