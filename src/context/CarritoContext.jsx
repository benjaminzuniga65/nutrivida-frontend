import { createContext, useContext, useState } from 'react'
import {
    agregarAlCarrito,
    calcularTotal,
    cambiarSesiones as cambiarSesionesItem,
    contarSesiones,
    quitarDelCarrito,
} from '../utils/carrito'

const CarritoContext = createContext(null)

// Funcionalidad 2: carrito de compras
export function CarritoProvider({ children }) {
    const [items, setItems] = useState([])

    const agregar = (plan, sesiones = 1) => setItems((actual) => agregarAlCarrito(actual, plan, sesiones))
    const quitar = (id) => setItems((actual) => quitarDelCarrito(actual, id))
    const cambiarSesiones = (id, sesiones) => setItems((actual) => cambiarSesionesItem(actual, id, sesiones))
    const vaciar = () => setItems([])

    const valor = {
        items,
        agregar,
        quitar,
        cambiarSesiones,
        vaciar,
        total: calcularTotal(items),
        cantidadSesiones: contarSesiones(items),
    }

    return <CarritoContext.Provider value={valor}>{children}</CarritoContext.Provider>
}

export function useCarrito() {
    const contexto = useContext(CarritoContext)
    if (!contexto) throw new Error('useCarrito debe usarse dentro de <CarritoProvider>')
    return contexto
}
