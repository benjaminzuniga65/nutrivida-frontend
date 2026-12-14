// Reservas: /api/reservas
import api from './cliente'

// USER o ADMIN: confirmar el carrito. Body: { medioPago, items: [{ planId, sesiones }] }
export const crearReserva = (datos) => api.post('/reservas', datos).then((respuesta) => respuesta.data)

// USER o ADMIN: solo las reservas propias
export const listarMisReservas = () => api.get('/reservas/mias').then((respuesta) => respuesta.data)

// Solo ADMIN
export const listarReservas = () => api.get('/reservas').then((respuesta) => respuesta.data)

export const cambiarEstadoReserva = (id, estado) =>
    api.put(`/reservas/${id}/estado`, { estado }).then((respuesta) => respuesta.data)

export const eliminarReserva = (id) => api.delete(`/reservas/${id}`)
