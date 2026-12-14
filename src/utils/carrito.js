// Operaciones puras sobre la lista del carrito.
// Cada ítem tiene la forma { id, nombre, precio, imagen, sesiones }.
// Ninguna función modifica el arreglo recibido: siempre devuelven uno nuevo,
// así se pueden usar directamente dentro de setState.

export function agregarAlCarrito(items, plan, sesiones = 1) {
    const existente = items.find((item) => item.id === plan.id)
    if (existente) {
        return items.map((item) =>
            item.id === plan.id ? { ...item, sesiones: item.sesiones + sesiones } : item,
        )
    }
    return [
        ...items,
        {
            id: plan.id,
            nombre: plan.nombre,
            precio: plan.precio,
            imagen: plan.imagen,
            sesiones,
        },
    ]
}

export function quitarDelCarrito(items, id) {
    return items.filter((item) => item.id !== id)
}

// Cambia la cantidad de sesiones de un ítem. Mínimo 1 sesión.
export function cambiarSesiones(items, id, sesiones) {
    const cantidad = Math.max(1, sesiones)
    return items.map((item) => (item.id === id ? { ...item, sesiones: cantidad } : item))
}

export function calcularTotal(items) {
    return items.reduce((total, item) => total + item.precio * item.sesiones, 0)
}

export function contarSesiones(items) {
    return items.reduce((total, item) => total + item.sesiones, 0)
}
