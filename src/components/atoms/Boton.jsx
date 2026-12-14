import { Link } from 'react-router-dom'

// Botón con el estilo naranja original (.boton).
// Si recibe "to" se comporta como enlace, si no, como <button>.
//   variante: 'primario' (por defecto) | 'secundario'
export default function Boton({ to, variante = 'primario', className = '', type = 'button', children, ...resto }) {
    const clases = ['boton', variante === 'secundario' ? 'boton-secundario' : '', className]
        .filter(Boolean)
        .join(' ')

    if (to) {
        return (
            <Link to={to} className={clases} {...resto}>
                {children}
            </Link>
        )
    }
    return (
        <button type={type} className={clases} {...resto}>
            {children}
        </button>
    )
}
