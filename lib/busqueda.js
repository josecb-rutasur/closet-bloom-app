// Quita tildes, mayúsculas y espacios sobrantes para comparar textos.
export function normalizar(texto) {
  return String(texto ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

// Indica si el título de la prenda contiene lo que escribió la clienta.
export function coincideBusqueda(titulo, consulta) {
  return normalizar(titulo).includes(normalizar(consulta));
}
