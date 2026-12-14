// Formatea un número como precio en pesos chilenos, p.ej. 25000 -> "$25.000"
export function formatearPrecio(valor) {
    return '$' + Number(valor).toLocaleString('es-CL')
}

// Convierte "Plan Control de Peso" en "plan-control-de-peso"
export function crearSlug(texto) {
    return String(texto)
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
}

// Quita tildes y pasa a minúsculas para comparar textos al buscar
export function normalizarTexto(texto) {
    return String(texto ?? '')
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .trim()
}

// Formatea la fecha que entrega la API ("2026-11-20T10:30:00") como "20-11-2026 10:30"
export function formatearFechaHora(fechaIso) {
    const partes = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(fechaIso ?? '')
    if (!partes) return fechaIso ?? ''
    const [, anio, mes, dia, hora, minuto] = partes
    return `${dia}-${mes}-${anio} ${hora}:${minuto}`
}
