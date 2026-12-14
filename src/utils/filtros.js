import { normalizarTexto } from './formato'

// Filtra el catálogo por texto (nombre o descripción), especialidad y favoritos.
//   filtros.texto          -> texto libre ('' = sin filtro)
//   filtros.categoria      -> valor de especialidad ('todas' = sin filtro)
//   filtros.soloFavoritos  -> true para mostrar solo los favoritos
//   favoritos              -> arreglo con los id marcados como favoritos
export function filtrarPlanes(planes, filtros = {}, favoritos = []) {
    const { texto = '', categoria = 'todas', soloFavoritos = false } = filtros
    const busqueda = normalizarTexto(texto)

    return planes.filter((plan) => {
        if (categoria !== 'todas' && plan.categoria !== categoria) return false
        if (soloFavoritos && !favoritos.includes(plan.id)) return false
        if (busqueda === '') return true
        const contenido = normalizarTexto(`${plan.nombre} ${plan.descripcion}`)
        return contenido.includes(busqueda)
    })
}
