import { createContext, useContext, useEffect, useState } from 'react'
import * as authApi from '../api/authApi'
import { EVENTO_SESION_EXPIRADA, mensajeDeError } from '../api/cliente'
import {
    ROLES,
    aPayloadRegistro,
    actualizarUsuarioSesion,
    cerrarSesion as borrarSesion,
    guardarSesion,
    obtenerSesion,
} from '../utils/auth'

const AuthContext = createContext(null)

// Estado global de la sesión.
//  - Al cargar la app se lee la sesión de localStorage: por eso una recarga (F5) NO cierra la sesión.
//  - Luego se confirma con el backend (GET /api/auth/me) que el token sigue siendo válido
//    y se actualizan los datos del usuario (por si un ADMIN le cambió el rol).
//  - Si el backend rechaza la sesión, el cliente Axios lanza EVENTO_SESION_EXPIRADA y aquí se cierra.
export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(() => obtenerSesion()?.usuario ?? null)

    useEffect(() => {
        const alExpirar = () => setUsuario(null)
        window.addEventListener(EVENTO_SESION_EXPIRADA, alExpirar)
        return () => window.removeEventListener(EVENTO_SESION_EXPIRADA, alExpirar)
    }, [])

    useEffect(() => {
        if (!obtenerSesion()) return
        authApi
            .obtenerPerfil()
            .then((perfil) => {
                actualizarUsuarioSesion(perfil)
                setUsuario(perfil)
            })
            .catch(() => {
                // 401 sin posibilidad de renovar: el interceptor ya borró la sesión.
                // Sin conexión: se mantiene la sesión guardada hasta que vuelva el backend.
            })
    }, [])

    // Devuelve { ok: true, usuario } o { ok: false, error }
    const iniciarSesion = async (correo, contrasena) => {
        try {
            const datos = await authApi.iniciarSesion(correo.trim().toLowerCase(), contrasena)
            guardarSesion(datos)
            setUsuario(datos.usuario)
            return { ok: true, usuario: datos.usuario }
        } catch (error) {
            if (error.response?.status === 401) {
                return { ok: false, error: 'Correo o contraseña incorrectos' }
            }
            return { ok: false, error: mensajeDeError(error) }
        }
    }

    // Borra la sesión local de inmediato y avisa al backend para invalidar el refresh token
    const cerrarSesion = async () => {
        const sesion = obtenerSesion()
        borrarSesion()
        setUsuario(null)
        if (sesion?.refreshToken) {
            try {
                await authApi.cerrarSesion(sesion.refreshToken)
            } catch {
                /* si el backend no responde, la sesión local ya quedó cerrada */
            }
        }
    }

    // Devuelve { ok: true } o { ok: false, error }
    const registrar = async (datos) => {
        try {
            await authApi.registrar(aPayloadRegistro(datos))
            return { ok: true }
        } catch (error) {
            return { ok: false, error: mensajeDeError(error, 'No se pudo completar el registro') }
        }
    }

    const valor = {
        usuario,
        estaAutenticado: usuario !== null,
        esAdmin: usuario?.rol === ROLES.ADMIN,
        iniciarSesion,
        cerrarSesion,
        registrar,
    }

    return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

export function useAuth() {
    const contexto = useContext(AuthContext)
    if (!contexto) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
    return contexto
}
