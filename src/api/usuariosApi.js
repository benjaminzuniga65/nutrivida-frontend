// Gestión de usuarios: /api/usuarios (solo ADMIN)
import api from './cliente'

export const listarUsuarios = () => api.get('/usuarios').then((respuesta) => respuesta.data)

export const cambiarRolUsuario = (id, rol) =>
    api.put(`/usuarios/${id}/rol`, { rol }).then((respuesta) => respuesta.data)

export const eliminarUsuario = (id) => api.delete(`/usuarios/${id}`)
