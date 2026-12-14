import { describe, expect, it } from 'vitest'
import {
    CLAVE_SESION,
    ROLES,
    aPayloadRegistro,
    actualizarUsuarioSesion,
    cerrarSesion,
    estaAutenticado,
    guardarSesion,
    leerPayloadToken,
    obtenerSesion,
    tieneRol,
    tokenExpirado,
} from '../utils/auth'

// Arma un JWT de prueba (la firma no importa: el frontend no la verifica, lo hace el backend)
function crearToken(payload) {
    const parte = (objeto) => Buffer.from(JSON.stringify(objeto)).toString('base64url')
    return `${parte({ alg: 'HS512' })}.${parte(payload)}.firma-de-prueba`
}

const USUARIO = { id: 2, nombre: 'Paciente', correo: 'paciente@gmail.com', rol: 'USER' }

describe('Sesión en localStorage (tokens del backend)', () => {
    it('guarda la sesión, la recupera al "recargar" y la borra al cerrar sesión', () => {
        // Arrange
        const respuestaLogin = { accessToken: 'token-acceso', refreshToken: 'token-refresh', usuario: USUARIO }

        // Act
        guardarSesion(respuestaLogin)
        const recuperada = obtenerSesion()
        const autenticadoAntes = estaAutenticado()
        cerrarSesion()

        // Assert
        expect(recuperada).toEqual(respuestaLogin)
        expect(autenticadoAntes).toBe(true)
        expect(localStorage.getItem(CLAVE_SESION)).toBeNull()
        expect(estaAutenticado()).toBe(false)
    })

    it('solo guarda tokens y usuario: nunca la contraseña ni otros campos', () => {
        // Arrange
        const datos = { accessToken: 'a', refreshToken: 'r', usuario: USUARIO, contrasena: 'Secreta123' }

        // Act
        guardarSesion(datos)
        const textoGuardado = localStorage.getItem(CLAVE_SESION)

        // Assert
        expect(textoGuardado).not.toContain('Secreta123')
        expect(Object.keys(obtenerSesion()).sort()).toEqual(['accessToken', 'refreshToken', 'usuario'])
    })

    it('ignora una sesión corrupta o incompleta', () => {
        // Arrange
        localStorage.setItem(CLAVE_SESION, '{esto no es json')
        const corrupta = obtenerSesion()
        localStorage.setItem(CLAVE_SESION, JSON.stringify({ accessToken: 'a', usuario: USUARIO }))

        // Act
        const incompleta = obtenerSesion()

        // Assert
        expect(corrupta).toBeNull()
        expect(incompleta).toBeNull()
    })

    it('actualiza los datos del usuario sin perder los tokens', () => {
        // Arrange
        guardarSesion({ accessToken: 'a', refreshToken: 'r', usuario: USUARIO })

        // Act
        actualizarUsuarioSesion({ ...USUARIO, rol: 'ADMIN' })

        // Assert
        expect(obtenerSesion().usuario.rol).toBe('ADMIN')
        expect(obtenerSesion().accessToken).toBe('a')
    })
})

describe('Lectura del JWT y roles', () => {
    it('lee el payload del token, incluso con tildes', () => {
        // Arrange
        const token = crearToken({ sub: 'andres@gmail.com', nombre: 'Andrés Núñez', rol: 'USER', exp: 2000000000 })

        // Act
        const payload = leerPayloadToken(token)

        // Assert
        expect(payload.sub).toBe('andres@gmail.com')
        expect(payload.nombre).toBe('Andrés Núñez')
        expect(payload.rol).toBe('USER')
    })

    it('detecta si el token ya expiró o no se puede leer', () => {
        // Arrange
        const ahora = Date.UTC(2026, 10, 27)
        const vigente = crearToken({ exp: ahora / 1000 + 600 })
        const vencido = crearToken({ exp: ahora / 1000 - 1 })

        // Act
        const resultados = [tokenExpirado(vigente, ahora), tokenExpirado(vencido, ahora), tokenExpirado('basura', ahora)]

        // Assert
        expect(resultados).toEqual([false, true, true])
    })

    it('verifica el rol del usuario', () => {
        // Arrange
        const admin = { rol: ROLES.ADMIN }

        // Act
        const esAdmin = tieneRol(admin, ROLES.ADMIN)
        const esUser = tieneRol(admin, ROLES.USER)

        // Assert
        expect(esAdmin).toBe(true)
        expect(esUser).toBe(false)
        expect(tieneRol(null, ROLES.ADMIN)).toBe(false)
    })
})

describe('Datos del registro que se envían a la API', () => {
    it('convierte los tipos, normaliza el correo y quita "confirmar"', () => {
        // Arrange
        const formulario = {
            nombre: ' Luis ',
            apellido: 'Pérez',
            correo: ' Luis@Gmail.com ',
            fono: '+56911112222',
            fenac: '1999-01-01',
            especialidad: 'peso',
            modalidad: 'online',
            peso: '72.5',
            estatura: '178',
            objetivo: 'bajar',
            alergias: '  ',
            contrasena: 'Clave1234',
            confirmar: 'Clave1234',
        }

        // Act
        const payload = aPayloadRegistro(formulario)

        // Assert
        expect(payload.correo).toBe('luis@gmail.com')
        expect(payload.nombre).toBe('Luis')
        expect(payload.peso).toBe(72.5)
        expect(payload.estatura).toBe(178)
        expect(payload.alergias).toBe('')
        expect(payload).not.toHaveProperty('confirmar')
    })
})
