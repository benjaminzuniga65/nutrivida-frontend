// CRUD del catálogo: /api/planes (GET público; POST/PUT/DELETE solo ADMIN)
import api from './cliente'

export const listarPlanes = () => api.get('/planes').then((respuesta) => respuesta.data)

export const obtenerPlan = (id) => api.get(`/planes/${id}`).then((respuesta) => respuesta.data)

export const crearPlan = (plan) => api.post('/planes', plan).then((respuesta) => respuesta.data)

export const actualizarPlan = (id, plan) => api.put(`/planes/${id}`, plan).then((respuesta) => respuesta.data)

export const eliminarPlan = (id) => api.delete(`/planes/${id}`)
