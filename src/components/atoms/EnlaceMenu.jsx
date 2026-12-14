import { NavLink } from 'react-router-dom'

// Elemento del menú principal. Según el tipo es:
//   ruta   -> enlace a otra página (marca la pestaña activa)
//   ancla  -> salto a una sección de la misma página (#nosotros)
//   accion -> botón con el mismo aspecto (cerrar sesión)
export default function EnlaceMenu({ tipo = 'ruta', to, onClick, children }) {
    if (tipo === 'ancla') {
        return (
            <a href={to} className="enlace-menu" onClick={onClick}>
                {children}
            </a>
        )
    }
    if (tipo === 'accion') {
        return (
            <button type="button" className="enlace-menu" onClick={onClick}>
                {children}
            </button>
        )
    }
    return (
        <NavLink to={to} end={to === '/'} className="enlace-menu" onClick={onClick}>
            {children}
        </NavLink>
    )
}
