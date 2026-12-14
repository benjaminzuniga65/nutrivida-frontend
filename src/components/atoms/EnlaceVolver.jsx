import { Link } from 'react-router-dom'

export default function EnlaceVolver({ to, children }) {
    return (
        <Link to={to} className="enlace-volver">
            {children}
        </Link>
    )
}
