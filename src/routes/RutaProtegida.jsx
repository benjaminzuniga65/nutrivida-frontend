import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Restringe el acceso a una página del frontend.
//   - Sin sesión: envía al login recordando a qué página se quería entrar.
//   - Con "rol" (p. ej. rol="ADMIN"): si el usuario no tiene ese rol, va a /sin-permiso.
// Ojo: esto protege la INTERFAZ. La protección real de los datos está en el backend
// (SecurityConfig responde 401/403 aunque alguien se salte esta validación).
export default function RutaProtegida({ children, rol }) {
    const { estaAutenticado, usuario } = useAuth()
    const location = useLocation()

    if (!estaAutenticado) {
        return <Navigate to="/login" replace state={{ desde: location.pathname }} />
    }
    if (rol && usuario?.rol !== rol) {
        return <Navigate to="/sin-permiso" replace />
    }
    return children
}
