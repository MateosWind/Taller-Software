// Formatea un numero como precio en pesos argentinos.
export function pesos(valor) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 2,
  }).format(valor)
}

// Pasa la fecha ISO que devuelve el backend a algo legible.
export function fecha(iso) {
  return new Date(iso).toLocaleString('es-AR', {
    dateStyle: 'short',
    timeStyle: 'short',
  })
}
