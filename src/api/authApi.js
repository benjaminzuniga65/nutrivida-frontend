// Endpoints de autenticación: /api/auth/...
import api from './cliente'

// POST /api/auth/login -> { accessToken, refreshToken, tipo, expiraEnSegundos, usuario }
export const iniciarSesion = (correo, contrasena) =>
    api.post('/auth/login', { correo, contrasena }).then((respuesta) => respuesta.data)

// POST /api/auth/registro -> usuario creado (rol USER)
export const registrar = (datos) => api.post('/auth/registro', datos).then((respuesta) => respuesta.data)

// GET /api/auth/me -> datos del dueño del token
export const obtenerPerfil = () => api.get('/auth/me').then((respuesta) => respuesta.data)

// POST /api/auth/logout -> invalida el refresh token en la base de datos
export const cerrarSesion = (refreshToken) => api.post('/auth/logout', { refreshToken })
