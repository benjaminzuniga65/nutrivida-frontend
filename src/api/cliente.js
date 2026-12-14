// ============================================================
// Cliente HTTP (Axios) que usa toda la app para hablar con Spring Boot.
//
//  - baseURL: http://localhost:8080/api (se puede cambiar en el archivo .env)
//  - Interceptor de PETICIÓN: agrega "Authorization: Bearer <accessToken>"
//    a cada llamada si hay una sesión iniciada.
//  - Interceptor de RESPUESTA: si el backend responde 401 porque el access
//    token expiró, pide uno nuevo con el refresh token UNA sola vez y repite
//    la petición original sin que el usuario se entere. Si la renovación
//    falla, borra la sesión y avisa a AuthContext para que cierre la sesión.
// ============================================================
import axios from 'axios'
import { cerrarSesion, guardarSesion, obtenerSesion } from '../utils/auth'

export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api'

// Evento que escucha AuthContext cuando la sesión deja de ser válida
export const EVENTO_SESION_EXPIRADA = 'nutrivida:sesion-expirada'

// Rutas a las que no se les intenta renovar el token (son las que lo entregan)
const RUTAS_SIN_RENOVACION = ['/auth/login', '/auth/registro', '/auth/refresh', '/auth/logout']

const api = axios.create({
    baseURL: API_URL,
    headers: { 'Content-Type': 'application/json' },
    timeout: 10000,
})

// ---------- 1) Antes de cada petición: adjuntar el token ----------
export function agregarToken(config) {
    const sesion = obtenerSesion()
    if (sesion?.accessToken) {
        config.headers = config.headers ?? {}
        config.headers.Authorization = `Bearer ${sesion.accessToken}`
    }
    return config
}

api.interceptors.request.use(agregarToken)

// ---------- 2) Si la respuesta es 401: renovar y reintentar ----------
let renovacionEnCurso = null

async function renovarToken() {
    const sesion = obtenerSesion()
    if (!sesion?.refreshToken) throw new Error('No hay refresh token')
    // Se usa axios directo (no "api") para que esta llamada no pase por los interceptores
    const { data } = await axios.post(`${API_URL}/auth/refresh`, { refreshToken: sesion.refreshToken })
    guardarSesion(data)
    return data.accessToken
}

api.interceptors.response.use(
    (respuesta) => respuesta,
    async (error) => {
        const original = error.config
        const esRutaDeAuth = RUTAS_SIN_RENOVACION.some((ruta) => original?.url?.startsWith(ruta))

        if (error.response?.status === 401 && original && !original._reintentado && !esRutaDeAuth && obtenerSesion()) {
            original._reintentado = true
            try {
                // Si varias peticiones fallan a la vez, todas esperan la MISMA renovación
                if (!renovacionEnCurso) {
                    renovacionEnCurso = renovarToken().finally(() => {
                        renovacionEnCurso = null
                    })
                }
                const nuevoToken = await renovacionEnCurso
                original.headers.Authorization = `Bearer ${nuevoToken}`
                return api(original)
            } catch {
                cerrarSesion()
                window.dispatchEvent(new Event(EVENTO_SESION_EXPIRADA))
            }
        }
        return Promise.reject(error)
    },
)

// Convierte un error de Axios en un texto para mostrar al usuario
export function mensajeDeError(error, porDefecto = 'Ocurrió un error inesperado') {
    if (!error?.response) {
        return 'No se pudo conectar con el servidor. Revisa que el backend esté encendido en el puerto 8080.'
    }
    const datos = error.response.data
    if (datos?.errores && Object.keys(datos.errores).length > 0) {
        return Object.values(datos.errores).join(' · ')
    }
    return datos?.mensaje ?? porDefecto
}

export default api
