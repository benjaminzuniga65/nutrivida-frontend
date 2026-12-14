import { act, render, renderHook, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import SelectorSesiones from '../components/molecules/SelectorSesiones'
import FormularioLogin from '../components/organisms/FormularioLogin'
import { AuthProvider } from '../context/AuthContext'
import { CarritoProvider, useCarrito } from '../context/CarritoContext'
import RutaProtegida from '../routes/RutaProtegida'
import * as authApi from '../api/authApi'
import { ROLES, guardarSesion, obtenerSesion } from '../utils/auth'
import { MENSAJES } from '../utils/validaciones'

// La API de autenticación se reemplaza por funciones simuladas:
// las pruebas no necesitan el backend encendido.
vi.mock('../api/authApi', () => ({
    iniciarSesion: vi.fn(),
    registrar: vi.fn(),
    obtenerPerfil: vi.fn(() => Promise.reject(new Error('sin backend en las pruebas'))),
    cerrarSesion: vi.fn(() => Promise.resolve()),
}))

function sesionDe(rol) {
    return {
        accessToken: 'token-de-prueba',
        refreshToken: 'refresh-de-prueba',
        usuario: { id: 1, nombre: 'Prueba', correo: 'prueba@gmail.com', rol },
    }
}

// Rutas mínimas para probar la protección por sesión y por rol
function renderizarRutas(rutaInicial) {
    return render(
        <AuthProvider>
            <MemoryRouter initialEntries={[rutaInicial]}>
                <Routes>
                    <Route path="/login" element={<p>Pantalla de login</p>} />
                    <Route path="/sin-permiso" element={<p>Sin permiso</p>} />
                    <Route
                        path="/admin"
                        element={
                            <RutaProtegida rol={ROLES.ADMIN}>
                                <p>Panel privado</p>
                            </RutaProtegida>
                        }
                    />
                    <Route
                        path="/perfil"
                        element={
                            <RutaProtegida>
                                <p>Mi perfil</p>
                            </RutaProtegida>
                        }
                    />
                </Routes>
            </MemoryRouter>
        </AuthProvider>,
    )
}

describe('RutaProtegida (restricciones por sesión y rol)', () => {
    it('sin sesión redirige al login y no muestra el panel', () => {
        // Arrange (localStorage vacío: lo limpia setup.js)

        // Act
        renderizarRutas('/admin')

        // Assert
        expect(screen.getByText('Pantalla de login')).toBeInTheDocument()
        expect(screen.queryByText('Panel privado')).not.toBeInTheDocument()
    })

    it('un USER no puede entrar al panel del ADMIN', () => {
        // Arrange
        guardarSesion(sesionDe(ROLES.USER))

        // Act
        renderizarRutas('/admin')

        // Assert
        expect(screen.getByText('Sin permiso')).toBeInTheDocument()
        expect(screen.queryByText('Panel privado')).not.toBeInTheDocument()
    })

    it('un USER sí puede ver su perfil', () => {
        // Arrange
        guardarSesion(sesionDe(ROLES.USER))

        // Act
        renderizarRutas('/perfil')

        // Assert
        expect(screen.getByText('Mi perfil')).toBeInTheDocument()
    })

    it('un ADMIN con sesión guardada ve el panel (la sesión sobrevive a la recarga)', () => {
        // Arrange
        guardarSesion(sesionDe(ROLES.ADMIN))

        // Act
        renderizarRutas('/admin')

        // Assert
        expect(screen.getByText('Panel privado')).toBeInTheDocument()
    })
})

describe('SelectorSesiones', () => {
    it('muestra la cantidad y avisa cuando se pulsa + o −', async () => {
        // Arrange
        const usuario = userEvent.setup()
        const alSumar = vi.fn()
        const alRestar = vi.fn()
        render(<SelectorSesiones cantidad={3} onSumar={alSumar} onRestar={alRestar} />)

        // Act
        await usuario.click(screen.getByRole('button', { name: /sumar sesión/i }))
        await usuario.click(screen.getByRole('button', { name: /restar sesión/i }))

        // Assert
        expect(screen.getByTestId('cantidad-sesiones')).toHaveTextContent('3')
        expect(alSumar).toHaveBeenCalledTimes(1)
        expect(alRestar).toHaveBeenCalledTimes(1)
    })
})

describe('FormularioLogin (conectado a POST /api/auth/login)', () => {
    beforeEach(() => {
        vi.clearAllMocks() // cada prueba parte sin llamadas registradas
    })

    function renderizarLogin() {
        return render(
            <AuthProvider>
                <MemoryRouter initialEntries={['/login']}>
                    <Routes>
                        <Route path="/login" element={<FormularioLogin />} />
                        <Route path="/perfil" element={<p>Perfil del paciente</p>} />
                        <Route path="/admin" element={<p>Panel del administrador</p>} />
                    </Routes>
                </MemoryRouter>
            </AuthProvider>,
        )
    }

    async function escribirYEnviar(correo, contrasena) {
        const usuario = userEvent.setup()
        await usuario.type(screen.getByLabelText(/correo electronico/i), correo)
        await usuario.type(screen.getByLabelText(/^contraseña/i), contrasena)
        await usuario.click(screen.getByRole('button', { name: /enviar/i }))
    }

    it('muestra el error de correo cuando el dominio no es válido (sin llamar a la API)', async () => {
        // Arrange
        renderizarLogin()

        // Act
        await escribirYEnviar('persona@yahoo.com', 'Segura123')

        // Assert
        expect(screen.getByText(MENSAJES.correo)).toBeInTheDocument()
        expect(authApi.iniciarSesion).not.toHaveBeenCalled()
    })

    it('muestra un aviso si el backend responde 401', async () => {
        // Arrange
        authApi.iniciarSesion.mockRejectedValueOnce({ response: { status: 401, data: {} } })
        renderizarLogin()

        // Act
        await escribirYEnviar('noexiste@gmail.com', 'Segura123')

        // Assert
        expect(await screen.findByText('Correo o contraseña incorrectos')).toBeInTheDocument()
        expect(obtenerSesion()).toBeNull()
    })

    it('con credenciales correctas guarda los tokens y lleva al USER a su perfil', async () => {
        // Arrange
        authApi.iniciarSesion.mockResolvedValueOnce(sesionDe(ROLES.USER))
        renderizarLogin()

        // Act
        await escribirYEnviar('Prueba@Gmail.com', 'Segura123')

        // Assert
        expect(await screen.findByText('Perfil del paciente')).toBeInTheDocument()
        expect(authApi.iniciarSesion).toHaveBeenLastCalledWith('prueba@gmail.com', 'Segura123')
        await waitFor(() => expect(obtenerSesion()?.accessToken).toBe('token-de-prueba'))
    })

    it('un ADMIN entra directo al panel de control', async () => {
        // Arrange
        authApi.iniciarSesion.mockResolvedValueOnce(sesionDe(ROLES.ADMIN))
        renderizarLogin()

        // Act
        await escribirYEnviar('admin@duocuc.cl', 'Admin1234')

        // Assert
        expect(await screen.findByText('Panel del administrador')).toBeInTheDocument()
    })
})

describe('CarritoProvider (estado con useState)', () => {
    it('agrega planes y actualiza el total y la cantidad de sesiones', () => {
        // Arrange
        const { result } = renderHook(() => useCarrito(), { wrapper: CarritoProvider })
        const plan = { id: 1, nombre: 'Plan Control de Peso', precio: 25000, imagen: '/img/a.jpg' }

        // Act
        act(() => result.current.agregar(plan, 2))
        act(() => result.current.agregar(plan, 1))

        // Assert
        expect(result.current.items).toHaveLength(1)
        expect(result.current.cantidadSesiones).toBe(3)
        expect(result.current.total).toBe(75000)
    })
})
