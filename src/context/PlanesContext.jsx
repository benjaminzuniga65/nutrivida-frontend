import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import * as planesApi from '../api/planesApi'
import { mensajeDeError } from '../api/cliente'
import { aPayloadPlan, buscarPlanPorId } from '../utils/planes'

const PlanesContext = createContext(null)

// Catálogo de planes conectado a Spring Boot:
//  - al montar la app se hace GET /api/planes
//  - crear / actualizar / eliminar llaman a POST / PUT / DELETE y, si el backend
//    responde bien, se actualiza el estado. Así lo que se ve en pantalla es lo
//    mismo que quedó guardado en MySQL.
export function PlanesProvider({ children }) {
    const [planes, setPlanes] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState('')

    const recargar = useCallback(async () => {
        setCargando(true)
        try {
            const lista = await planesApi.listarPlanes()
            setPlanes(lista)
            setError('')
        } catch (e) {
            setError(mensajeDeError(e, 'No se pudieron cargar los planes'))
        } finally {
            setCargando(false)
        }
    }, [])

    useEffect(() => {
        recargar()
    }, [recargar])

    // Si el backend rechaza la operación, el error sube a quien llamó (el panel muestra el mensaje)
    const crear = async (datos) => {
        const nuevo = await planesApi.crearPlan(aPayloadPlan(datos))
        setPlanes((actual) => [...actual, nuevo])
        return nuevo
    }

    const actualizar = async (id, datos) => {
        const actualizado = await planesApi.actualizarPlan(id, aPayloadPlan(datos))
        setPlanes((actual) => actual.map((plan) => (plan.id === id ? actualizado : plan)))
        return actualizado
    }

    const eliminar = async (id) => {
        await planesApi.eliminarPlan(id)
        setPlanes((actual) => actual.filter((plan) => plan.id !== id))
    }

    const obtener = (id) => buscarPlanPorId(planes, id)

    return (
        <PlanesContext.Provider value={{ planes, cargando, error, recargar, crear, actualizar, eliminar, obtener }}>
            {children}
        </PlanesContext.Provider>
    )
}

export function usePlanes() {
    const contexto = useContext(PlanesContext)
    if (!contexto) throw new Error('usePlanes debe usarse dentro de <PlanesProvider>')
    return contexto
}
