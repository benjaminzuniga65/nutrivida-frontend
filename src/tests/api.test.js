import { describe, expect, it } from 'vitest'
import { agregarToken, mensajeDeError } from '../api/cliente'
import { guardarSesion } from '../utils/auth'

describe('Cliente Axios: token en cada petición', () => {
    it('agrega "Authorization: Bearer <token>" cuando hay sesión', () => {
        // Arrange
        guardarSesion({ accessToken: 'abc.def.ghi', refreshToken: 'r', usuario: { rol: 'USER' } })

        // Act
        const config = agregarToken({ headers: {} })

        // Assert
        expect(config.headers.Authorization).toBe('Bearer abc.def.ghi')
    })

    it('no agrega el header si no hay sesión (rutas públicas)', () => {
        // Arrange (localStorage vacío: lo limpia setup.js)

        // Act
        const config = agregarToken({ headers: {} })

        // Assert
        expect(config.headers).not.toHaveProperty('Authorization')
    })
})

describe('Mensajes de error de la API', () => {
    it('avisa cuando el backend no responde', () => {
        // Arrange
        const errorDeRed = { message: 'Network Error' }

        // Act
        const mensaje = mensajeDeError(errorDeRed)

        // Assert
        expect(mensaje).toMatch(/no se pudo conectar con el servidor/i)
    })

    it('muestra los errores de validación campo por campo', () => {
        // Arrange
        const error = {
            response: { status: 400, data: { mensaje: 'Datos inválidos', errores: { precio: 'Precio bajo', duracion: 'Duración baja' } } },
        }

        // Act
        const mensaje = mensajeDeError(error)

        // Assert
        expect(mensaje).toBe('Precio bajo · Duración baja')
    })

    it('usa el mensaje del backend o, si no viene, el mensaje por defecto', () => {
        // Arrange
        const conMensaje = { response: { status: 409, data: { mensaje: 'Ya existe un plan llamado "X"' } } }
        const sinMensaje = { response: { status: 500, data: {} } }

        // Act
        const resultados = [mensajeDeError(conMensaje), mensajeDeError(sinMensaje, 'Falló')]

        // Assert
        expect(resultados).toEqual(['Ya existe un plan llamado "X"', 'Falló'])
    })
})
