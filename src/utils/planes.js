// Convierte los valores del formulario del panel (todo texto) al JSON que espera
// la API (POST/PUT /api/planes). El id y la imagen los asigna el backend:
//   - id: autoincremental en MySQL
//   - imagen: si viene vacía se usa la imagen genérica (/img/plan-generico.svg)
export function aPayloadPlan(datos) {
    return {
        nombre: datos.nombre.trim(),
        descripcion: datos.descripcion.trim(),
        precio: Number(datos.precio),
        infoAdicional: (datos.infoAdicional ?? '').trim(),
        categoria: datos.categoria,
        modalidad: datos.modalidad,
        duracion: Number(datos.duracion),
    }
}

// Busca un plan en la lista comparando como texto (el id de la URL siempre es texto)
export function buscarPlanPorId(planes, id) {
    return planes.find((plan) => String(plan.id) === String(id))
}
